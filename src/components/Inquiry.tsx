import {useEffect,useRef,useState} from 'react'
import {useForm} from 'react-hook-form'
import {services,whatsapp,contacts} from '../lib/contact'
import {validReply,fileIssue,postalCode} from '../lib/fields'
const pages=import.meta.env.PUBLIC_GITHUB_PAGES==='true'
const base=(import.meta.env.PUBLIC_SITE_BASE||'')
type Inputs={place:string;message:string;name:string;reply:string;website:string}
type Props={initial?:string;hints:string[];live:boolean}
export default function Inquiry({initial,hints,live}:Props){
 const {register,handleSubmit,reset,formState:{errors}}=useForm<Inputs>({mode:'onSubmit'})
 const [service,pick]=useState(initial||'sonstiges')
 const [sent,done]=useState(false),[files,add]=useState<File[]>([]),[problem,notify]=useState(''),[failure,fail]=useState(''),[busy,wait]=useState(false)
 const upload=useRef<HTMLInputElement>(null),status=useRef<HTMLHeadingElement>(null),lock=useRef(false),id=useRef('')
 const idx=services.findIndex(x=>x.id===service)
 const selected=services[idx]?.name||''
 useEffect(()=>{
  const apply=()=>{
   const value=document.getElementById('anfrage')?.dataset.choice
   if(value&&!lock.current){pick(value);id.current='';done(false);fail('')}
  }
  apply()
  window.addEventListener('picked-service',apply)
  return ()=>window.removeEventListener('picked-service',apply)
 },[])
 useEffect(()=>{
  const current=document.getElementById('anfrage')
  if(!current)return
  const wa=current.querySelector<HTMLAnchorElement>('a[href^="https://wa.me"]')
  if(wa)wa.href=whatsapp(selected)
  current.querySelectorAll<HTMLAnchorElement>('a[href^="tel:"],a[href^="https://wa.me"]').forEach(a=>a.dataset.service=selected?service:'allgemein')
 },[service,selected])
 useEffect(()=>{if(sent)status.current?.focus()},[sent])
 async function send(values:Inputs){
  if(lock.current)return
  if(problem){upload.current?.focus();return}
  if(pages){
   const subject='Angebotsanfrage'+(selected?' – '+selected:'')
   const body='Name: '+values.name+'\nKontakt: '+values.reply+'\nPLZ: '+values.place+'\nLeistung: '+(selected||'Allgemein')+'\n\n'+values.message
   window.location.href='mailto:'+contacts.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
   done(true)
   return
  }
  const data=new FormData()
  Object.entries(values).forEach(([k,v])=>data.append(k,v))
  data.append('service',service)
  files.forEach(f=>data.append('photos',f))
  id.current ||= crypto.randomUUID()
  data.append('id',id.current)
  lock.current=true;wait(true);fail('')
  try{
   const res=await fetch('/api/anfrage',{method:'POST',body:data,signal:AbortSignal.timeout(25000)})
   const answer=await res.json()
   if(!res.ok||!answer.ok||answer.test===live)throw Error(answer.error||'')
   reset();done(true);add([]);id.current=''
  }catch(err){
   fail(err instanceof Error && err.message.startsWith('Bitte ')?err.message:'Ihre Anfrage konnte nicht bestätigt werden. Ihre Angaben bleiben im Formular. Versuchen Sie es erneut oder rufen Sie uns an.')
  }finally{lock.current=false;wait(false)}
 }
 return <div className="inquiry">
 {sent?<div role="status" className="done">
  <h3 ref={status} tabIndex={-1}>{pages?'E-Mail-Entwurf vorbereitet.':live?'Vielen Dank für Ihre Anfrage.':'Test erfolgreich.'}</h3>
  <p>{pages?'Bitte senden Sie die Nachricht in Ihrem E-Mail-Programm ab.':live?'Ihre Nachricht wurde zum Versand angenommen. Wir melden uns über den angegebenen Kontakt.':'Die Angaben wurden geprüft. Im Vorschaumodus wird keine Nachricht versendet.'}</p>
  <button type="button" className="text-link" onClick={()=>{pick(initial||'sonstiges');done(false);requestAnimationFrame(()=>document.getElementById('anfrage-name')?.focus())}}>Neue Anfrage</button>
 </div>:<form method="post" action="/api/anfrage" encType="multipart/form-data" noValidate onChange={()=>{id.current=''}} onSubmit={handleSubmit(send)} aria-label="Angebot anfragen">
  <input {...register('website')} type="text" tabIndex={-1} autoComplete="off" hidden aria-label="Leer lassen"/>
  <input type="hidden" name="service" value={service}/>
  {selected&&<p className="subject">Anfrage für <strong>{selected}</strong></p>}
  <fieldset disabled={busy}>
  <div className="field-pair">
   <div><label htmlFor="anfrage-name">Name</label>
    <input id="anfrage-name" required type="text" {...register('name',{validate:v=>v.trim().length>=2})} maxLength={100} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name?'name-error':undefined}/>
    {errors.name&&<small id="name-error" role="alert">Bitte geben Sie Ihren Namen ein.</small>}
   </div>
   <div><label htmlFor="plz">PLZ des Einsatzorts</label>
    <input id="plz" required type="text" {...register('place',{pattern:postalCode,required:true})} maxLength={5} inputMode="numeric" pattern="[0-9]{5}" autoComplete="postal-code" aria-invalid={!!errors.place} aria-describedby={errors.place?'place-error':undefined}/>
    {errors.place&&<small id="place-error" role="alert">Bitte fünf Ziffern eingeben.</small>}
   </div>
  </div>
  <div><label htmlFor="antwort">Telefonnummer oder E-Mail</label>
   <input id="antwort" type="text" required {...register('reply',{validate:validReply})} aria-invalid={!!errors.reply} aria-describedby={errors.reply?'reply-error':undefined} maxLength={180} autoCapitalize="none" spellCheck={false} autoComplete="email"/>
   {errors.reply&&<small id="reply-error" role="alert">Bitte geben Sie eine gültige Telefonnummer oder E-Mail-Adresse ein.</small>}
  </div>
  <div><label htmlFor="projekt">Projektbeschreibung</label>
   <textarea id="projekt" required {...register('message',{validate:v=>v.trim().length>=5})} maxLength={2000} rows={4} aria-invalid={!!errors.message} aria-describedby={errors.message?'project-error':undefined} placeholder={hints[idx]||'Zum Beispiel: 35 m² Laminat verlegen. Der alte Boden muss noch raus.'}/>
   {errors.message&&<small id="project-error" role="alert">Bitte beschreiben Sie das Vorhaben mit mindestens fünf Zeichen.</small>}
  </div>
  {!pages&&<div className="photo-upload">
   <label htmlFor="photos">Fotos hinzufügen (optional)</label>
   <input id="photos" ref={upload} type="file" accept="image/jpeg,image/png,image/webp" multiple aria-describedby={problem?'photo-info photo-error':'photo-info'} aria-invalid={!!problem} onChange={e=>{
    const incoming=Array.from(e.target.files||[]);e.target.value=''
    const merged=[...files,...incoming];const issue=fileIssue(merged)
    notify(issue);if(!issue)add(merged)
   }}/>
   <p className="fine" id="photo-info">Bis zu 3 Bilder, je 3 MB · JPG, PNG oder WebP</p>
   {problem&&<small role="alert" id="photo-error">{problem} <button type="button" onClick={()=>{notify('');upload.current?.focus()}}>Auswahl verwerfen</button></small>}
   <div aria-live="polite">{files.map((f,i)=><div className="file" key={i}><span>{f.name}</span><button aria-label={'Entfernen: '+f.name} type="button" onClick={()=>{notify('');add(files.filter((_,k)=>k!==i));id.current='';upload.current?.focus()}}>Entfernen</button></div>)}</div>
  </div>}
  <p className="fine">Ihre Angaben verwenden wir zur Bearbeitung Ihrer Anfrage. <a target="_blank" rel="noopener" href={base+"/datenschutz/"}>Datenschutzhinweise</a></p>
  {failure&&<small role="alert">{failure} <a href={contacts.dial}>Anrufen</a> oder <a href={whatsapp(selected)} target="_blank" rel="noopener noreferrer">WhatsApp nutzen</a>.</small>}
  {pages&&<p className="fine">Fotos können Sie im E-Mail-Programm anhängen.</p>}
  <div className="send-row">
   <button type="submit" className="btn primary" aria-describedby={live||pages?undefined:'test-mode'}>{pages?'E-Mail vorbereiten':busy?'Wird geprüft …':live?'Angebot anfragen':'Anfrage testen'}</button>
   {!live&&!pages&&<span id="test-mode">Testmodus · Kein Versand</span>}
  </div>
  </fieldset>
 </form>}
 </div>
}
