import {readdir,readFile,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
const base=process.env.PUBLIC_SITE_BASE
if(!base||!/^\/[A-Za-z0-9_-]+$/.test(base))throw Error('PUBLIC_SITE_BASE fehlt')
const origin=process.env.SITE_URL
for(const f of await readdir('dist/client',{recursive:true})){
 if(!/\.(html|css|js|xml|txt)$/.test(f))continue
 const path=join('dist/client',f)
 let s=await readFile(path,'utf8')
 s=s.replace(/(["'`(])\/(?!\/)(?=[\w#?."'\`)]|$)/g,(match,prefix,offset)=>{
  if(s.slice(offset+1).startsWith(base))return match
  return prefix+base+'/'
 })
 if(f.endsWith('.html'))s=s.replace(/(\s|,)\/(\_astro\/)/g,'$1'+base+'/$2')
 if(origin)s=s.replaceAll(origin+'/',origin+base+'/')
 await writeFile(path,s)
}
