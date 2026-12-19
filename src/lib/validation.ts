import {z} from 'zod'
import {services} from './contact.ts'
import {validReply,postalCode} from './fields.ts'
export {fileIssue,maxBytes} from './fields.ts'
export const inquiry=z.object({
 service:z.string().refine(x=>services.some(s=>s.id===x)||x==='sonstiges'),
 place:z.string().trim().regex(postalCode),
 message:z.string().trim().min(5).max(2000),
 name:z.string().trim().min(2).max(100).regex(/^[^\n\r]+$/),
 reply:z.string().trim().max(180).refine(validReply)
})