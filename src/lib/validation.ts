import {z} from 'zod'
import {services} from './contact.ts'
export const inquiry=z.object({
 service:z.string().refine(x=>services.some(s=>s.id===x)||x==='sonstiges'),
 place:z.string().trim().min(2).max(100),
 message:z.string().trim().min(5).max(2000),
 name:z.string().trim().min(2).max(100).regex(/^[^\n\r]+$/),
 reply:z.string().trim().max(180).refine(validReply)
})
export function validReply(raw:string){
 const val=raw.trim()
 return z.email().safeParse(val).success || (/^\+?[\d() ./-]+$/.test(val)&&/^\d{6,18}$/.test(val.replace(/\D/g,'')))
}
export const allowed=['image/jpeg','image/webp','image/png']
export const maxBytes=3*1024*1024
export function fileIssue(files:File[]){
 if(files.length>3)return 'Bitte wählen Sie höchstens drei Bilder aus.'
 if(files.some(f=>!allowed.includes(f.type)))return 'Bitte verwenden Sie JPEG, PNG oder WebP.'
 if(files.some(f=>!f.size||f.size>maxBytes))return 'Ein Foto ist leer oder größer als 3 MB.'
 return ''
}