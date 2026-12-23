import {readdir,readFile,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
const base=process.env.PUBLIC_SITE_BASE
if(!base||!/^\/[A-Za-z0-9_-]+$/.test(base))throw Error('PUBLIC_SITE_BASE fehlt')
const origin=process.env.SITE_URL
for(const f of await readdir('dist/client',{recursive:true})){
 if(!/\.(html|css|xml)$/.test(f)&&f!=='robots.txt')continue
 const path=join('dist/client',f)
 let s=await readFile(path,'utf8')
 // Scope the project prefix to actual URLs. Never edit bundled JavaScript.
 const prefix=url=>url.startsWith('/')&&!url.startsWith('//')&&!url.startsWith(base+'/')?base+url:url
 if(f.endsWith('.html')){
  s=s.replace(/\b(href|src|action|component-url|renderer-url)="([^"]*)"/g,(_,attr,url)=>attr+'="'+prefix(url)+'"')
  s=s.replace(/\bsrcset="([^"]*)"/g,(_,set)=>'srcset="'+set.replace(/(^|,\s*)(\/[^\s,]+)/g,(_m,sep,url)=>sep+prefix(url))+'"')
 }
 if(f.endsWith('.css'))s=s.replace(/url\((["']?)(\/[^"')]+)\1\)/g,(_,quote,url)=>'url('+quote+prefix(url)+quote+')')
 if(origin)s=s.replaceAll(origin+'/',origin+base+'/')
 await writeFile(path,s)
}
