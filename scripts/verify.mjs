import {readFile,readdir,stat} from 'node:fs/promises'
import {join} from 'node:path'
import assert from 'node:assert/strict'
const dir='dist/client'
const seen=new Set(),descriptions=new Set()
const pages=process.env.PUBLIC_GITHUB_PAGES==='true'
const base=pages?process.env.PUBLIC_SITE_BASE:''
const origin=process.env.SITE_URL||'https://dari-handwerk-eching.pearlygeranium64.chatgpt.site'
const sitemap=await readFile(join(dir,'sitemap-0.xml'),'utf8')
const expected=new Set()
const list=(await readdir(dir,{recursive:true})).filter(f=>f.endsWith('.html'))
assert.equal(list.length,21)
const urls=new Set()
for(const file of list){
 const page=await readFile(join(dir,file),'utf8')
 const route='/'+file.replaceAll('\\','/').replace(/index\.html$/,'')
 const url=origin+base+route
 const legal=/404|impressum|datenschutz/.test(file)
 const canonical=page.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
 if(!legal){
  assert.equal(canonical,url,file)
  expected.add(url)
  if(pages)assert(!page.includes('noindex'),file)
 }
 if(pages)assert(!page.includes(base+base+'/'),file)
 const description=page.match(/<meta name="description" content="([^"]+)"/)?.[1]
 assert(description&&!descriptions.has(description),file);descriptions.add(description)
 const graph=JSON.parse(page.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1])['@graph']
 assert(graph.some(n=>n['@type']==='WebPage'||n['@type']==='CollectionPage'),file)
 if(route.startsWith('/ratgeber/')||route==='/einsatzgebiet/'){
  const crumbs=graph.find(n=>n['@type']==='BreadcrumbList')
  assert.equal(crumbs.itemListElement.at(-1).item,url)
  if(route.startsWith('/ratgeber/')&&route!=='/ratgeber/'){
   const article=graph.find(n=>n['@type']==='Article')
   assert(article?.headline&&article.image.startsWith(origin+base+'/_astro/'),file)
   assert(page.includes('name="service" value="'+graph.find(n=>n['@type']==='Service').url.split('/').at(-2)+'"'),file)
  }
 }
 const title=page.match(/<title>(.+?)<\/title>/)?.[1]
 assert(title&&!seen.has(title),file); seen.add(title)
 assert.equal((page.match(/<h1(?:\s|>)/g)||[]).length,1,file)
 assert(page.includes('tel:+491638069288')&&page.includes('https://wa.me/491638069288'),file)
 if(!/404|impressum|datenschutz/.test(file))assert(page.includes('id="anfrage"'),file)
 if(!/404|impressum|datenschutz/.test(file)){
  const fields=[...page.matchAll(/<(?:input|textarea)\b[^>]*\bname="([^"]+)"[^>]*>/g)].filter(m=>!m[0].includes('hidden')).map(m=>m[1]).sort()
  assert.deepEqual(fields,['message','name','place','reply'],file)
  if(pages)assert(page.includes('E-Mail vorbereiten')&&!page.includes('type="file"'),file)
  else assert(page.includes('type="file"')&&page.includes('/api/anfrage'),file)
  if(file.includes('leistungen'))assert(page.includes('name="service" value="'+file.split(/[\\/]/)[1]+'"'),file)
 }
 const targets=[...page.matchAll(/(?:href|src|component-url|renderer-url)="(\/[^"]*)"/g)].map(m=>m[1])
 for(const [,set] of page.matchAll(/srcset="([^"]*)"/g))targets.push(...set.split(',').map(x=>x.trim().split(' ')[0]))
 for(const target of targets){
  assert(target.startsWith(base+'/'),file+' '+target)
  const [path,id]=target.split('#')
  const targetFile=join(dir,decodeURIComponent(path.slice(base.length).split('?')[0]),path.endsWith('/')?'index.html':'')
  if(!urls.has(targetFile))assert((await stat(targetFile)).isFile(),targetFile)
  urls.add(targetFile)
  if(id)assert((await readFile(targetFile,'utf8')).includes('id="'+id+'"'),target)
 }
 for(const [,id] of page.matchAll(/href="#([^"]+)"/g))assert(page.includes('id="'+id+'"'),file+' #'+id)
}
assert.deepEqual(new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])),expected)
if(pages)assert((await readFile(join(dir,'robots.txt'),'utf8')).includes('Sitemap: '+origin+base+'/sitemap-index.xml'))
console.log(list.length+' pages, '+urls.size+' local destinations verified.')
