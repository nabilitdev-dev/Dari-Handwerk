import type { ImageMetadata } from 'astro'
const files = import.meta.glob<{default:ImageMetadata}>('../photos/*.jpg',{eager:true})
export function photo(name:string){return files['../photos/'+name+'.jpg'].default}