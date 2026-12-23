import {build} from 'esbuild'
import {cp,mkdir,readFile,writeFile,access,readdir} from 'node:fs/promises'
import sharp from 'sharp'
import {join} from 'node:path'
const live=process.env.PUBLIC_LIVE==='true'
const indexable=live||process.env.PUBLIC_GITHUB_PAGES==='true'
if(live && (!process.env.SITE_URL?.startsWith('https://')||process.env.SITE_URL.includes('chatgpt.site')))throw Error('Eigene HTTPS-Domain als SITE_URL eintragen.')
if(live&& (await Promise.all(['impressum','datenschutz'].map(x=>readFile('src/pages/'+x+'.astro','utf8')))).some(text=>text.includes('class="pending"')))throw Error('Entwürfe von Impressum und Datenschutz vor der Veröffentlichung ersetzen.')
await mkdir('dist/server',{recursive:true})
await mkdir('dist/.openai',{recursive:true})
if(await access('.openai/hosting.json').then(()=>true).catch(()=>false))await cp('.openai/hosting.json','dist/.openai/hosting.json')
await cp('drizzle','dist/.openai/drizzle',{recursive:true})
await sharp('src/photos/dachgeschoss.jpg').resize(900,600,{fit:'cover',position:'centre'}).jpeg({quality:85}).toFile('dist/client/vorschau.jpg')
const origin=new URL(process.env.SITE_URL||'https://dari-handwerk-eching.pearlygeranium64.chatgpt.site').origin
await writeFile('dist/client/robots.txt',indexable?'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap-index.xml\n':'User-agent: *\nDisallow: /\n')
await writeFile('dist/client/_headers','/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n'+(indexable?'':'  X-Robots-Tag: noindex, nofollow\n')+'/_astro/*\n  Cache-Control: public, max-age=31536000, immutable\n')
const pages={}
for(const file of await readdir('dist/client',{recursive:true})){
 if(!file.endsWith('.html'))continue
 const key='/'+file.replaceAll('\\','/').replace(/index\.html$/,'')
 pages[key]=await readFile(join('dist/client',file),'utf8')
}
await build({entryPoints:['worker/index.ts'],bundle:true,format:'esm',target:'es2022',platform:'browser',minify:true,define:{LIVE_BUILD:JSON.stringify(live),HTML_PAGES:JSON.stringify(pages)},outfile:'dist/server/index.js'})
console.log(Object.keys(pages).length+' HTML-Seiten, '+(live?'Produktivmodus':'Testmodus'))
