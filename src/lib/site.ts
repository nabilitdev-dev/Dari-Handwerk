export const live = !import.meta.env.SITE.includes('localhost')

export const firma = {
  name: 'Dari Handwerker',
  alternativ: 'Dari Handwerk',
  telefon: '0163 8069288',
  tel: '+491638069288',
  email: 'darihandwerk@gmail.com',
  // Vor dem Livegang ausfüllen. Ein Build mit SITE_URL bricht ab, solange Pflichtangaben fehlen.
  inhaber: '',
  strasse: '',
  plzOrt: '',
  ustId: '', // optional, nur falls vorhanden
  hoster: '', // Name und Anschrift des Hosting-Anbieters für die Datenschutzerklärung
}

const pflicht = ['inhaber', 'strasse', 'plzOrt', 'hoster'] as const
export const fehlend = pflicht.filter((feld) => !firma[feld])
if (live && fehlend.length) {
  throw new Error(`Livegang gestoppt. In src/lib/site.ts fehlen: ${fehlend.join(', ')}`)
}

export const link = (pfad = '') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + pfad
export const whatsapp = (text = 'Hallo Dari Handwerker, ich möchte ein kostenloses Angebot anfragen.') =>
  `https://wa.me/${firma.tel.slice(1)}?text=${encodeURIComponent(text)}`
