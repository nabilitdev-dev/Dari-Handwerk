import {readFile,readdir,stat} from 'node:fs/promises'
import {join} from 'node:path'
import assert from 'node:assert/strict'
const dir='dist/client'
const seen=new Set()
const list=(await readdir(dir,{recursive:true})).filter(f=>f.endsWith('.html'))
assert.equal(list.length,13)
const urls=new Set()
for(const file of list){
 const page=await readFile(join(dir,file),'utf8')
 const title=page.match(/<title>(.+?)<\/title>/)?.[1]
 assert(title&&!seen.has(title),file); seen.add(title)
 assert.equal((page.match(/<h1(?:\s|>)/g)||[]).length,1,file)
 assert(page.includes('tel:+491638069288')&&page.includes('https://wa.me/491638069288'),file)
 if(!/404|impressum|datenschutz/.test(file))assert(page.includes('id="anfrage"'),file)
 if(!/404|impressum|datenschutz/.test(file)){
  const fields=[...page.matchAll(/<(?:input|textarea)\b[^>]*\bname="([^"]+)"[^>]*>/g)].filter(m=>!m[0].includes('hidden')).map(m=>m[1]).sort()
  assert.deepEqual(fields,['message','name','place','reply'],file)
  if(process.env.PUBLIC_GITHUB_PAGES!=='true')assert(page.includes('type="file"')&&page.includes('/api/anfrage'),file)
  if(file.includes('leistungen'))assert(page.includes('name="service" value="'+file.split(/[\\/]/)[1]+'"'),file)
 }
 for(const [,target] of page.matchAll(/(?:href|src)="(\/[^"]*)"/g)){
  const [path,id]=target.split('#')
  const targetFile=join(dir,decodeURIComponent(path.split('?')[0].replace('/Dari-Handwerk/','/')),path.endsWith('/')?'index.html':'')
  if(!urls.has(targetFile))assert((await stat(targetFile)).isFile(),targetFile)
  urls.add(targetFile)
  if(id)assert((await readFile(targetFile,'utf8')).includes('id="'+id+'"'),target)
 }
 for(const [,id] of page.matchAll(/href="#([^"]+)"/g))assert(page.includes('id="'+id+'"'),file+' #'+id)
}
console.log(list.length+' pages, '+urls.size+' local destinations verified.')
