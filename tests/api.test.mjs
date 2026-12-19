import {test} from 'node:test'
import assert from 'node:assert/strict'
import {handleApi} from '../worker/api.ts'
const origin='https://local.example'
function post(overrides={},files=[],source=origin){
 const form=new FormData()
 for(const [k,v] of Object.entries({id:crypto.randomUUID(),service:'reinigung',place:'85386',name:'Beispiel',reply:'test@example.com',message:'Fenster reinigen',...overrides}))form.set(k,v)
 for(const f of files)form.append('photos',f)
 return new Request(origin+'/api/anfrage',{method:'POST',headers:{origin:source},body:form})
}
const jpeg=new File([new Uint8Array([255,216,255,1])],'a.jpg',{type:'image/jpeg'})
test('preview never emails or counts', async()=>{
 const r=await handleApi(post({},[jpeg]),{})
 assert.deepEqual(await r.json(),{ok:true,test:true,error:''})
 assert.equal((await handleApi(post({reply:'0163 / 8069288'}),{})).status,200)
})
test('invalid input, cross-site, bot and files',async()=>{
 for(const bad of [{place:''},{place:'Eching'},{place:'1234'},{place:'123456'},{service:'bad'},{reply:'hi'},{website:'spam'},{message:'   '},{id:'invalid'}])assert.equal((await handleApi(post(bad),{})).status,422)
 assert.equal((await handleApi(post({},[],'https://outside.example'),{})).status,403)
 for(const pics of [[new File(['test'],'a.jpg',{type:'image/jpeg'})],Array(4).fill(jpeg),[new File([new Uint8Array(3145729)],'a.jpg',{type:'image/jpeg'})]])assert.equal((await handleApi(post({},pics),{})).status,422)
 assert.equal((await handleApi(post(),{},true)).status,503)
})
test('failed delivery and successful acceptance use a mock service',async t=>{
 const writes=[]
 const env={RATE_SECRET:'test',DB:{prepare:q=>({bind(...args){return {first:()=>q.includes('throttle')?{hits:1}:null,q,args,run(){writes.push(this)}}}}),batch:rows=>writes.push(...rows)},MAIL_FROM:'test@example.com',RESEND_API_KEY:'mock'}
 const mock=t.mock.method(globalThis,'fetch',async()=>new Response(null,{status:500}))
 assert.equal((await handleApi(post(),env,true)).status,502)
 assert.equal(writes.filter(w=>w.args.includes('formular')).length,0)
 mock.mock.mockImplementation(async (_,req)=>{const data=JSON.parse(req.body);assert.equal(data.reply_to,'test@example.com');assert.equal(data.attachments.length,1);return Response.json({id:'msg'})})
 assert.equal((await handleApi(post({},[jpeg]),env,true)).status,200)
 for(const kind of ['whatsapp','telefon'])assert.equal((await handleApi(new Request(origin+'/api/kontakt',{method:'POST',body:new URLSearchParams({kind,service:'reinigung'})}),env,true)).status,200)
 assert.deepEqual(writes.filter(w=>w.q.startsWith('INSERT INTO counters')).map(w=>w.args[2]),['formular','whatsapp','telefon'])
})