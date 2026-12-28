import type { ImageMetadata } from 'astro'

// Bilder austauschen: neue Datei mit gleichem Namen in src/assets ablegen.
const dateien = import.meta.glob<{ default: ImageMetadata }>('../assets/*.jpg', { eager: true })
export function bild(name: string) {
  const datei = dateien[`../assets/${name}.jpg`]
  if (!datei) throw new Error(`Bild fehlt: src/assets/${name}.jpg`)
  return datei.default
}

export const stand = { text: 'Dezember 2026', iso: '2026-12-26' }

export interface Ort { name: string; plz: string; pfad: string; kurz: string; wiki: string }
export const orte: Ort[] = [
  { name: 'Eching', plz: '85386', pfad: 'hausmeisterservice-eching/', kurz: 'Ortskern, Eching-Ost, Dietersheim und Günzenhausen', wiki: 'Eching_(Landkreis_Freising)' },
  { name: 'Neufahrn', plz: '85375', pfad: 'handwerker-neufahrn/', kurz: 'Haus, Hof und Garten bis Massenhausen und Giggenhausen', wiki: 'Neufahrn_bei_Freising' },
  { name: 'Freising', plz: '85354', pfad: 'handwerker-freising/', kurz: 'Auszug, alte Bäume und Reparaturen in der Domstadt', wiki: 'Freising' },
  { name: 'Unterschleißheim', plz: '85716', pfad: 'handwerker-unterschleissheim/', kurz: 'Winterdienst ab 6.30 Uhr und Pflege für Wohnanlagen', wiki: 'Unterschleißheim' },
  { name: 'Oberschleißheim', plz: '85764', pfad: 'handwerker-oberschleissheim/', kurz: 'Bäume, Dachrinnen und Höfe rund um die Schlossanlage', wiki: 'Oberschleißheim' },
  { name: 'Garching', plz: '85748', pfad: 'handwerker-garching/', kurz: 'Gehwege und Gewerbe von Hochbrück bis Dirnismaning', wiki: 'Garching_bei_München' },
  { name: 'Dachau', plz: '85221', pfad: 'handwerker-dachau/', kurz: 'Altstadt, Hecken und Vertretung im Urlaub', wiki: 'Dachau' },
  { name: 'München und Umgebung', plz: '', pfad: 'handwerker-muenchen/', kurz: 'Wohnung, Keller und Gehweg innerhalb und außerhalb des Rings', wiki: 'München' },
]

export interface Dienst { pfad: string; name: string; titel: string; kurz: string; bild: string; alt: string; leistungen: string[] }
export const dienste: Dienst[] = [
  { pfad: 'leistungen/reinigung/', name: 'Reinigung', titel: 'Reinigung innen und außen', kurz: 'Fenster, Pflaster, Fassade, Dach und Dachrinne. Auch Grundreinigung, Mülltonnen und Abflüsse.', bild: 'reinigung', alt: 'Hand im roten Handschuh reinigt ein Fenster mit einer Sprühflasche',
    leistungen: ['Pflastersteinreinigung', 'Fassadenreinigung', 'Dachreinigung', 'Dachrinnenreinigung', 'Fensterreinigung', 'Grundreinigung', 'Mülltonnenreinigung', 'Abflussrohre reinigen'] },
  { pfad: 'leistungen/gartenpflege/', name: 'Gartenpflege', titel: 'Garten, Hecken und Bäume', kurz: 'Rasen mähen, Hecken schneiden, Bäume pflegen oder entfernen. Einmalig oder regelmäßig.', bild: 'garten', alt: 'Beet mit weißen Hortensien und hohen Gräsern neben einem Gartenweg',
    leistungen: ['Rasenmähen und Gartenpflege', 'Hecken schneiden', 'Bäume pflegen oder entfernen'] },
  { pfad: 'leistungen/reparaturen-boden/', name: 'Reparaturen und Böden', titel: 'Kleine Reparaturen und Böden', kurz: 'Klemmende Türen, lose Beschläge, Regale. Dazu Laminatböden, auch unter der Schräge.', bild: 'regale', alt: 'Eingepasste Holzregale auf drei Seiten einer schmalen Vorratskammer',
    leistungen: ['Kleine Reparaturen', 'Laminatarbeiten'] },
  { pfad: 'leistungen/entruempelung-transport/', name: 'Entrümpelung und Transport', titel: 'Entrümpelung und Transport', kurz: 'Keller, Dachboden, Garage oder ganze Wohnung räumen. Und holen, was nicht ins Auto passt.', bild: 'umzug', alt: 'Gestapelte Umzugskartons in einem leeren, hellen Raum',
    leistungen: ['Entrümpelungen', 'Transporte vom Baumarkt, IKEA usw.'] },
  { pfad: 'leistungen/winterdienst/', name: 'Winterdienst', titel: 'Winterdienst', kurz: 'Räumen und Streuen auf Gehwegen, Zufahrten und vor dem Eingang.', bild: 'steine', alt: 'Gehweg aus grauen Platten und hellem Naturstein',
    leistungen: ['Winterdienst'] },
  { pfad: 'leistungen/schluesseldienst/', name: 'Schlüsseldienst 24h', titel: 'Türöffnung und Schlüsseldienst', kurz: 'Ausgesperrt oder Schlüssel weg? Rund um die Uhr erreichbar, auch für neue Schlösser.', bild: 'tuer', alt: 'Schlüsselbund im Schloss einer Haustür mit Metallklinke',
    leistungen: ['Türöffnung', 'Wechsel von Schlössern und Zylindern'] },
]

// Referenzen: Bild in src/assets ablegen und hier eine Zeile ergänzen.
export const vergleich = {
  vorher: { bild: 'ausbau', alt: 'Leeres Dachgeschoss mit offenem Unterboden aus Holzplatten' },
  nachher: { bild: 'dachgeschoss', alt: 'Dasselbe Dachgeschoss mit fertig verlegtem Boden in Holzoptik' },
  titel: 'Dachgeschoss mit neuem Boden',
  text: 'Aus dem offenen Unterboden wurde ein Wohnraum. Der Boden läuft bis in die Nischen unter der Schräge, die Balken blieben sichtbar.',
}
export const referenzen = [
  { bild: 'hecke', alt: 'Frisch geschnittene, lange Hecke entlang einer Straße', titel: 'Hecke in Form gebracht' },
  { bild: 'beet', alt: 'Kleines Beet mit Natursteinen eingefasst neben einer Haustreppe', titel: 'Beet am Hauseingang' },
]

export type Frage = [string, string]
export const fragen: Frage[] = [
  ['Welcher Handwerker in Eching übernimmt auch kleine Aufträge?', 'Dari Handwerker kommt in 85386 Eching auch für eine einzelne Reparatur, einen Heckenschnitt oder einen Transport vom Baumarkt. Sammeln Sie mehrere Kleinigkeiten auf einer Liste, dann lassen sie sich in einem Termin erledigen.'],
  ['Was kostet ein Handwerker oder Hausmeisterservice in Eching?', 'Das hängt von Fläche, Aufwand und Häufigkeit ab. Schicken Sie ein paar Fotos und ungefähre Maße. Danach erhalten Sie ein Angebot. Anfrage und Angebot sind kostenlos.'],
  ['Arbeiten Sie auch für Hausverwaltungen und Firmen?', 'Ja. Wir arbeiten für Privatkunden, Firmen und Hausverwaltungen, einmalig oder regelmäßig. Nennen Sie uns Objekt, Aufgaben und den gewünschten Rhythmus.'],
  ['Ist eine Besichtigung nötig?', 'Bei vielen Arbeiten genügen Fotos und Maße. Bei größeren Flächen oder schwierigem Zugang vereinbaren wir einen Termin vor Ort.'],
  ['Ich habe mich ausgesperrt. Was soll ich tun?', 'Rufen Sie an, statt zu schreiben: 0163 8069288. Der Türöffnungsservice ist rund um die Uhr erreichbar. Nennen Sie Adresse und Stockwerk und ob die Tür nur zugefallen oder abgeschlossen ist. Fragen Sie am Telefon gleich nach dem Preis.'],
  ['Welches Eching ist gemeint?', 'Eching im Landkreis Freising mit der Postleitzahl 85386, nördlich von München. Eching am Ammersee und Eching bei Landshut sind andere Gemeinden. Dazu kommen Neufahrn, Freising, Unterschleißheim, Oberschleißheim, Garching, Dachau sowie München und Umgebung.'],
]
