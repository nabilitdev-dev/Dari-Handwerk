import type {D1Database} from '@cloudflare/workers-types'
import {contacts,services} from '../src/lib/contact.ts'
import {inquiry,fileIssue,maxBytes} from '../src/lib/validation.ts'
interface Env{DB?:D1Database;RESEND_API_KEY?:string;MAIL_FROM?:string;RATE_SECRET?:string}
function result(status:number,error='',test=false){
 return Response.json({ok:status===200,test,error},{status,headers:{'Cache-Control':'no-store'}})
}
const increment='INSERT INTO counters(day,service,kind,total) VALUES(?,?,?,1) ON CONFLICT(day,service,kind) DO UPDATE SET total=total+1'
async function limit(db:D1Database,req:Request,kind:string,secret:string){
 const now=Math.floor(Date.now()/1000),bucket=Math.floor(now/600)
 const raw=[secret,req.headers.get('cf-connecting-ip')||'local',bucket,kind].join('-')
 const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw)))
 const key=Array.from(hash).slice(0,16).join('.')
 await db.batch([db.prepare('DELETE FROM throttle WHERE expires <= ?').bind(now),db.prepare('DELETE FROM accepted WHERE expires <= ?').bind(now)])
 const row=await db.prepare('INSERT INTO throttle (key,expires,hits) VALUES(?,?,1) ON CONFLICT(key) DO UPDATE SET hits=hits+1 RETURNING hits').bind(key,(bucket+1)*600).first<{hits:number}>()
 return !!row&&row.hits<=(kind==='anfrage'?10:90)
}
async function validPhoto(f:File){
 const b=new Uint8Array(await f.slice(0,12).arrayBuffer())
 const start=(...v:number[])=>v.every((n,i)=>b[i]===n)
 if(f.type==='image/jpeg')return start(255,216,255)
 if(f.type==='image/png')return start(137,80,78,71,13,10,26,10)
 return f.type==='image/webp'&&start(82,73,70,70)&&String.fromCharCode(...b.slice(8))==='WEBP'
}
async function base64(f:File){
 const a=new Uint8Array(await f.arrayBuffer())
 let binary=''
 for(let i=0;i<a.length;i+=16384)binary+=String.fromCharCode(...a.subarray(i,i+16384))
 return btoa(binary)
}
export async function handleApi(req:Request,env:Env,live=false){
 const url=new URL(req.url)
 const endpoint=url.pathname.replace(/\/$/,'')
 if(!['/api/kontakt','/api/anfrage'].includes(endpoint))return result(404)
 if(req.method!=='POST')return result(405)
 if(req.headers.get('Sec-Fetch-Site')==='cross-site'||(req.headers.has('origin')&&req.headers.get('origin')!==url.origin))return result(403)
 const click=endpoint==='/api/kontakt'
 if(click&&!live)return result(200,'',true)
 const size=Number(req.headers.get('content-length'))
 if(size>(click?800:3*maxBytes+26000))return result(413,'Bitte verkleinern Sie die Fotos.')
 const type=req.headers.get('content-type')||''
 if(!type.startsWith(click?'application/x-www-form-urlencoded':'multipart/form-data'))return result(415)
 const db=env.DB
 const day=new Date().toISOString().slice(0,10)
 if(live&&(!db||!env.RATE_SECRET))return result(503)
 try{
  if(db&&!await limit(db,req,click?'kontakt':'anfrage',env.RATE_SECRET||'preview'))return result(429,'Bitte warten Sie einige Minuten und versuchen Sie es erneut.')
 }catch{if(live)return result(503)}
 if(!size&&req.body){
  const limit=click?800:3*maxBytes+26000
  const reader=req.body.getReader(),pieces:Uint8Array<ArrayBuffer>[]=[]
  let length=0
  while(true){
   const {done,value}=await reader.read()
   if(done)break
   length+=value.byteLength
   if(length>limit){void reader.cancel();return result(413)}
   pieces.push(new Uint8Array(value))
  }
  req=new Request(req.url,{method:'POST',headers:req.headers,body:new Blob(pieces)})
 }
 let form:FormData
 try{form=await req.formData()}catch{return result(400)}
 const service=String(form.get('service')||'')
 const label=services.find(s=>s.id===service)?.name
 if(click){
  const kind=String(form.get('kind'))
  if(!['telefon','whatsapp'].includes(kind)||(!label&&!['sonstiges','allgemein'].includes(service)))return result(400)
  try{await db!.prepare(increment).bind(day,service,kind).run()}catch{return result(503)}
  return result(200)
 }
 const id=String(form.get('id'))
 const parsed=inquiry.safeParse(Object.fromEntries(form))
 if(form.get('website')||!parsed.success||!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(id))return result(422,'Bitte prüfen Sie Ihre Angaben.')
 const photos=form.getAll('photos')
 if(photos.some(f=>typeof f==='string')||fileIssue(photos as File[])||!(await Promise.all((photos as File[]).map(validPhoto))).every(Boolean))return result(422,'Bitte verwenden Sie bis zu drei gültige JPG-, PNG- oder WebP-Fotos von je maximal 3 MB.')
 if(!live)return result(200,'',true)
 if(!env.RESEND_API_KEY||!env.MAIL_FROM)return result(503)
 const {name,reply,place,message}=parsed.data
 const text=['Anfrage über die Website','Leistung: '+(label||'Anderes Anliegen'),'Ort: '+place,'Name: '+name,'Kontakt: '+reply,'',message].join('\n')
 try{
  if(await db!.prepare('SELECT id FROM accepted WHERE id=?').bind(id).first())return result(200)
  const attachments=[]
  for(const [i,f] of (photos as File[]).entries())attachments.push({filename:'Bild-'+(i+1)+'.'+f.type.split('/')[1],content:await base64(f)})
  const sent=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'anfrage-'+id},body:JSON.stringify({from:env.MAIL_FROM,to:[contacts.email],subject:'Website-Anfrage · '+(label||'Sonstiges'),reply_to:reply.includes('@')?reply:undefined,text,attachments}),signal:AbortSignal.timeout(18000)})
  if(!sent.ok||!(await sent.json() as {id?:string}).id)return result(502)
 }catch{return result(502)}
 // Never report a failed send merely because aggregate metrics could not be updated.
 try{
  await db!.batch([db!.prepare('INSERT INTO accepted(id,expires) VALUES(?,?)').bind(id,Math.floor(Date.now()/1000)+86400),db!.prepare(increment).bind(day,service,'formular')])
 }catch{console.warn('Statistik zur Anfrage konnte nicht gespeichert werden.')}
 return result(200)
}