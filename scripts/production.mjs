import {readFile,writeFile} from 'node:fs/promises'
const config=JSON.parse(await readFile('wrangler.jsonc','utf8'))
const id=process.env.DARI_D1_ID
if(!id||!/^([a-f0-9]{8}-([a-f0-9]{4}-){3}[a-f0-9]{12})$/i.test(id)||id===config.d1_databases[0].database_id)throw Error('DARI_D1_ID fehlt oder ist ungültig.')
config.d1_databases[0].database_id=id
config.workers_dev=false
config.routes=[{pattern:new URL(process.env.SITE_URL).hostname,custom_domain:true}]
await writeFile('wrangler.production.json',JSON.stringify(config,null,2))
