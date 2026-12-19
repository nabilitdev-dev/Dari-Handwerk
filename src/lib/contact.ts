export const contacts={phone:'0163 8069288', dial:'tel:+491638069288',email:'darihandwerk@gmail.com'}
export function whatsapp(label='') {
  const subject=label?'eine Anfrage zum Thema „'+label+'“':'eine Anfrage';
  return 'https://wa.me/491638069288?text='+encodeURIComponent('Hallo Dari Handwerk, ich habe '+subject+'. Es geht um folgende Arbeiten in ')
}
export const areas=['Eching','Neufahrn bei Freising','Unterschleißheim','Garching','Oberschleißheim']
export const services=[
 {id:'renovierung-innenausbau',name:'Renovierung & Innenausbau'},
 {id:'gartenbau-gartenpflege',name:'Gartenbau & Gartenpflege'},
 {id:'aussenanlagen-erdarbeiten',name:'Außenanlagen & Erdarbeiten'},
 {id:'reinigung',name:'Reinigung'},
 {id:'reparaturen-montage',name:'Reparaturen & Montage'},
 {id:'entruempelung-umzuege',name:'Entrümpelung & Umzüge'}
]
export const serviceLink=(i:number)=>'/leistungen/'+services[i].id+'/'
export function trackLinks(root:Document){
 if(import.meta.env.PUBLIC_GITHUB_PAGES==='true')return
 root.addEventListener('click',event=>{
  if(!(event.target instanceof Element))return
  const link=event.target.closest('a')
  if(!link)return
  const kind=link.href.startsWith('tel:')?'telefon':link.href.startsWith('https://wa.me/')?'whatsapp':''
  if(!kind)return
  const service=link.dataset.service||document.body.dataset.service||'allgemein'
  const body=new URLSearchParams({kind,service})
  if(!navigator.sendBeacon?.('/api/kontakt',body))void fetch('/api/kontakt',{method:'POST',body,keepalive:true}).catch(()=>{})
 })
}