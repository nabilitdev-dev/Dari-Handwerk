import { orte, type Frage } from './inhalte'
import { firma, link } from './site'

const basis = import.meta.env.SITE
export const absolut = (pfad = '') => new URL(link(pfad), basis).href
export const betriebId = `${absolut()}#betrieb`

export const stadt = (name: string) => {
  const ort = orte.find((o) => o.name.startsWith(name))
  return {
    '@type': 'City',
    name,
    ...(ort && { sameAs: `https://de.wikipedia.org/wiki/${encodeURI(ort.wiki)}` }),
    ...(name === 'Eching' && { containedInPlace: { '@type': 'AdministrativeArea', name: 'Landkreis Freising' } }),
  }
}
export const gebiet = orte.map((o) => stadt(o.name.replace(' und Umgebung', '')))

const [plz, ...ort] = firma.plzOrt.split(' ')
export const betrieb = {
  '@type': 'HomeAndConstructionBusiness',
  '@id': betriebId,
  name: firma.name,
  alternateName: firma.alternativ,
  url: absolut(),
  telephone: firma.tel,
  email: firma.email,
  logo: absolut('apple-touch-icon.png'),
  image: absolut('og.jpg'),
  ...(firma.strasse && { address: { '@type': 'PostalAddress', streetAddress: firma.strasse, postalCode: plz, addressLocality: ort.join(' '), addressCountry: 'DE' } }),
  areaServed: gebiet,
}
export const website = { '@type': 'WebSite', '@id': `${absolut()}#website`, url: absolut(), name: firma.name, inLanguage: 'de-DE', publisher: { '@id': betriebId } }
export const faq = (fragen: Frage[], url: string) => ({
  '@type': 'FAQPage', '@id': `${url}#fragen`, inLanguage: 'de-DE',
  mainEntity: fragen.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
})
export const rundUmDieUhr = { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' }
