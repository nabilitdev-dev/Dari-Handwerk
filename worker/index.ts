import type {D1Database,Fetcher} from '@cloudflare/workers-types'
import {handleApi} from './api.ts'
declare const HTML_PAGES:Record<string,string>
declare const LIVE_BUILD:boolean
const pages=HTML_PAGES
interface Env {ASSETS?:Fetcher;DB?:D1Database;RESEND_API_KEY?:string;MAIL_FROM?:string;RATE_SECRET?:string}
export default {
 async fetch(req:Request,env:Env){
  const u=new URL(req.url)
  if(u.pathname.startsWith('/api/'))return handleApi(req,env,LIVE_BUILD)
  // Fallback for preview hosts that route extensionless HTML requests through the Worker.
  const key=u.pathname.replace(/\/?$/,'/')
  if(env.ASSETS&&!pages[key])return env.ASSETS.fetch(req.url)
  const html=pages[key]||pages['/404.html']
  return new Response(req.method==='HEAD'?null:html,{status:pages[key]?200:404,headers:{'Content-Type':'text/html;charset=UTF-8','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'}})
 }
}