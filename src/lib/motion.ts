export function initMotion(){
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const nodes=document.querySelectorAll<HTMLElement>('.portfolio article,.steps>div,.about-img,.service-images,.breakdown article')
 if(!nodes.length)return
 const ob=new IntersectionObserver((entries)=>{
   for(const e of entries){
     if(!e.isIntersecting)continue
     ob.unobserve(e.target)
     import('gsap').then(({gsap})=>{
       if(e.target.isConnected)gsap.from(e.target,{y:18,opacity:.68,duration:.64,ease:'power2.out',clearProps:'transform,opacity'})
     }).catch(()=>{})
   }
 },{rootMargin:'0px 0px 30px 0px'})
 nodes.forEach(el=>ob.observe(el))
 document.addEventListener('astro:before-swap',()=>ob.disconnect(),{once:true})
}