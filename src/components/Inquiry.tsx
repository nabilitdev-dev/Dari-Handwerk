import {useEffect,useRef,useState} from 'react'
import {useForm} from 'react-hook-form'
import {services,whatsapp,contacts} from '../lib/contact'
import {validReply,fileIssue} from '../lib/validation'
type Inputs={service:string;place:string;message:string;name:string;reply:string;website:string}
type Props={initial?:string;hints:string[];live:boolean}
export default function Inquiry({initial,hints,live}:Props){
 const {register,trigger,getValues,watch,setValue,formState:{errors}}=useForm<Inputs>({defaultValues:{service:initial||''},mode:'onTouched'})
 const [step,go]=useState(1),[files,add]=useState<File[]>([]),[problem,notify]=useState(''),[failure,fail]=useState(''),[busy,wait]=useState(false)
 const filePicker=useRef<HTMLInputElement>(null),panel=useRef<HTMLDivElement>(null),lock=useRef(false),id=useRef('')
 const service=watch('service')
 const idx=services.findIndex(x=>x.id===service)
 const selected=services[idx]?.name||'Anderes Anliegen'
 const next=(n:number)=>{
  go(n)
  requestAnimationFrame(()=>{
    const heading=panel.current?.querySelector<HTMLElement>('h3')
    heading?.focus({preventScroll:true})
    if(heading&& (heading.getBoundingClientRect().top<40||heading.getBoundingClientRect().top>window.innerHeight*.32))panel.current?.scrollIntoView({block:'start'})
  })
 }
 useEffect(()=>{
  const apply=()=>{
   const value=document.getElementById('anfrage')?.dataset.choice
   if(value){setValue('service',value,{shouldValidate:true});go(2);fail('')}
  }
  apply()
  window.addEventListener('picked-service',apply)
  return ()=>window.removeEventListener('picked-service',apply)
 },[setValue])
 useEffect(()=>{
  const current=document.querySelector<HTMLElement>('.contact')
  if(!current)return
  const wa=current.querySelector<HTMLAnchorElement>('a[href^="https://wa.me"]')
  if(wa)wa.href=whatsapp(service?selected:'')
  current.querySelectorAll<HTMLAnchorElement>('a[href^="tel:"],a[href^="https://wa.me"]').forEach(a=>{a.dataset.service=service||'allgemein'})
 },[service,selected])
 async function send(){
  if(lock.current)return
  if(step===1){if(await trigger('service',{shouldFocus:true}))next(2);return}
  if(step===2){if(await trigger(['place','message'],{shouldFocus:true})&&!problem)next(3);return}
  if(step!==3||!await trigger(['name','reply'],{shouldFocus:true})||lock.current)return
  const data=new FormData()
  Object.entries(getValues()).forEach(([k,v])=>data.append(k,v))
  files.forEach(f=>data.append('photos',f))
  id.current ||= crypto.randomUUID()
  data.append('id',id.current)
  lock.current=true;wait(true);fail('')
  try{
   const res=await fetch('/api/anfrage',{method:'POST',body:data,signal:AbortSignal.timeout(25000)})
   const answer=await res.json()
   if(!res.ok||!answer.ok||answer.test===live)throw Error(answer.error||'')
   next(4);add([]);id.current=''
  }catch(err){
   fail(err instanceof Error && err.message.startsWith('Bitte ')?err.message:'Ihre Anfrage konnte nicht bestätigt werden. Ihre Angaben bleiben im Formular. Versuchen Sie es erneut oder kontaktieren Sie uns direkt.')
  }finally{lock.current=false;wait(false)}
 }
 return <div className="inquiry" ref={panel}>
 {step===4?<div role="status" className="done">
  <h3 tabIndex={-1}>{live?'Vielen Dank für Ihre Anfrage.':'Test erfolgreich.'}</h3>
  <p>{live?'Ihre Nachricht wurde zum Versand angenommen. Wir melden uns über den angegebenen Kontakt.':'Die Angaben wurden geprüft. Im Vorschaumodus wird keine Nachricht versendet.'}</p>
  <button type="button" className="text-link" onClick={()=>{for(const k of ['place','name','message','reply'] as const)setValue(k,'');setValue('service',initial||'');next(1)}}>Neue Anfrage</button>
 </div>:<form method="post" action="/api/anfrage" encType="multipart/form-data" noValidate onChange={()=>{id.current=''}} onSubmit={e=>{e.preventDefault();void send()}}>
  <div className="form-top"><span>Schritt {step} von 3</span>{!live&&<span>Testmodus · Kein Versand</span>}</div>
  <div className="meter" aria-hidden="true"><i style={{width:step/3*100+'%'}}/></div>
  <input {...register('website')} type="text" tabIndex={-1} autoComplete="off" hidden aria-label="Leer lassen"/>
  {step===1&&<>
   <h3 tabIndex={-1}>Worum geht es?</h3>
   <div role="radiogroup" aria-label="Leistung" className="choices">
   {[...services,{id:'sonstiges',name:'Anderes Anliegen'}].map(s=><label key={s.id}><input type="radio" defaultChecked={initial===s.id} {...register('service',{required:true})} value={s.id}/>{s.name}</label>)}
   </div>
   {errors.service&&<small role="alert">Bitte wählen Sie eine Leistung aus.</small>}
  </>}
  {step===2&&<>
   <h3 tabIndex={-1}>Ihr Vorhaben</h3>
   <div className="selected-service">{selected}<button type="button" onClick={()=>next(1)}>Ändern</button></div>
   <label>Einsatzort oder PLZ<input {...register('place',{required:true,validate:v=>v.trim().length>1})} aria-invalid={!!errors.place} maxLength={100} placeholder="z. B. 85386 Eching" autoComplete="address-level2"/></label>
   {errors.place&&<small role="alert">Bitte geben Sie den Ort oder die PLZ an.</small>}
   <label>Was sollen wir machen?<textarea {...register('message',{required:true,validate:v=>v.trim().length>=5})} maxLength={2000} rows={4} aria-invalid={!!errors.message} placeholder={hints[idx]||'Eine kurze Beschreibung genügt.'}/></label>
   {errors.message&&<small role="alert">Bitte beschreiben Sie Ihr Anliegen mit mindestens fünf Zeichen.</small>}
   <input type="file" ref={filePicker} accept="image/jpeg,image/png,image/webp" multiple hidden onChange={e=>{
    const incoming=Array.from(e.target.files||[]);e.target.value=''
    const merged=[...files,...incoming];const issue=fileIssue(merged)
    notify(issue);if(!issue)add(merged)
   }}/>
   <button type="button" className="text-link upload" onClick={()=>{notify('');filePicker.current?.click()}}>Fotos hinzufügen (optional)</button>
   <p className="fine">Bis zu 3 Bilder, je 3 MB · JPG, PNG oder WebP</p>
   {problem&&<small role="alert">{problem} <button type="button" onClick={()=>notify('')}>Hinweis schließen</button></small>}
   {files.map((f,i)=><div className="file" key={i}><span>{f.name}</span><button type="button" onClick={()=>{notify('');add(files.filter((_,k)=>k!==i));id.current=''}}>Entfernen</button></div>)}
  </>}
  {step===3&&<>
   <h3 tabIndex={-1}>Wie erreichen wir Sie?</h3>
   <p className="summary">{selected} · {getValues('place')}{files.length?' · '+files.length+' Foto(s)':''}</p>
   <label>Ihr Name<input {...register('name',{required:true,validate:v=>v.trim().length>=2})} maxLength={100} autoComplete="name" aria-invalid={!!errors.name}/></label>
   {errors.name&&<small role="alert">Bitte geben Sie Ihren Namen ein.</small>}
   <label>Telefonnummer oder E-Mail<input {...register('reply',{required:true,validate:validReply})} aria-invalid={!!errors.reply} maxLength={180} placeholder="Ein Kontaktweg genügt"/></label>
   {errors.reply&&<small role="alert">Bitte geben Sie eine gültige Telefonnummer oder E-Mail-Adresse ein.</small>}
   <p className="fine">Ihre Angaben verwenden wir zur Bearbeitung Ihrer Anfrage. <a target="_blank" rel="noopener" href="/datenschutz/">Datenschutzhinweise</a></p>
   {failure&&<small role="alert">{failure} <a href={contacts.dial}>Anrufen</a> oder <a href={whatsapp(selected)} target="_blank" rel="noopener noreferrer">WhatsApp nutzen</a>.</small>}
  </>}
  <div className="form-buttons flex items-center justify-between gap-3">
   {step>1&&<button type="button" disabled={busy} onClick={()=>{fail('');next(step-1)}}>Zurück</button>}
   <button type="submit" className="btn primary" disabled={busy}>{step<3?'Weiter':busy?'Wird geprüft …':live?'Anfrage senden':'Anfrage testen'}</button>
  </div>
 </form>}
 </div>
}