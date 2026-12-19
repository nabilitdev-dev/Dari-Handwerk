export function validReply(raw:string){
 const val=raw.trim()
 return /^[^\s@]+@[^\s@]+\.[^\s@.]+$/.test(val) || (/^\+?[\d() ./-]+$/.test(val)&&/^\d{6,18}$/.test(val.replace(/\D/g,'')))
}
export const postalCode=/^\d{5}$/
export const allowed=['image/jpeg','image/webp','image/png']
export const maxBytes=3*1024*1024
export function fileIssue(files:File[]){
 if(files.length>3)return 'Bitte wählen Sie höchstens drei Bilder aus.'
 if(files.some(f=>!allowed.includes(f.type)))return 'Bitte verwenden Sie JPEG, PNG oder WebP.'
 if(files.some(f=>!f.size||f.size>maxBytes))return 'Ein Foto ist leer oder größer als 3 MB.'
 return ''
}