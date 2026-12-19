import {services} from './contact'
export type Questions=[string,string][]
export const faq:Questions=[
 ['Was kostet mein Vorhaben?', 'Die Kosten hängen von der Fläche, dem Material und den Arbeiten vor Ort ab. Nennen Sie uns die ungefähren Maße und schicken Sie gern ein Foto mit. Dann können wir klären, was für ein Angebot noch fehlt.'],
 ['Ist eine Besichtigung nötig?', 'Für viele kleinere Arbeiten reichen zunächst Fotos und Maße. Bei einem Umbau oder einer größeren Außenanlage vereinbaren wir mit Ihnen bei Bedarf einen Termin vor Ort.'],
 ['Übernehmen Sie auch kleine Aufträge?', 'Ja. Sie können uns auch wegen einer einzelnen Tür, eines tropfenden Wasserhahns oder für den Schnitt einer Hecke anfragen.'],
 ['Wann ist ein Termin möglich?', 'Nennen Sie uns Ihren Wunschzeitraum in der Anfrage. Wir prüfen, was sich einrichten lässt. Bei einem festen Übergabetermin rufen Sie am besten direkt an.'],
 ['Ist mein Wohnort im Einsatzgebiet?', 'Wir arbeiten rund um Eching im Landkreis Freising, auch in Neufahrn, Unterschleißheim, Garching und Oberschleißheim. Für andere Orte nennen Sie uns einfach die Postleitzahl.']
]
interface Detail {photo:string; alt:string; intro:string; example:string; works:[string,string][]; questions:Questions; hint:string}
const details:Detail[]=[
 {photo:'dachgeschoss',alt:'Heller Dachraum mit Holzbalken und Boden in Holzoptik',
 intro:'Sie möchten einen Dachboden ausbauen, eine Wohnung vor dem Einzug renovieren oder nur einen Boden erneuern? Wir stimmen die einzelnen Arbeiten mit Ihnen ab.',
 example:'Ein Dachgeschoss wird zum Wohnraum. Die Schrägen werden verkleidet, die Wände gestrichen und zum Schluss der neue Boden verlegt. Die alten Balken bleiben sichtbar.',
 works:[['Wände, Decken und Böden','Trockenbau, Gipskarton, Dämmung im Innenausbau, Malerarbeiten sowie das Verlegen von Laminat und Parkett.'],['Im Bestand','Altbausanierung, Badrenovierung, Arbeiten an Treppen, Türen und Fenstern sowie die Abstimmung bei Feuchtigkeit und Schimmel.'],['Rund ums Gebäude','Fassaden- und Balkonsanierung, Ausbesserungen und Isolierarbeiten.']],
 questions:[['Kann die Wohnung während der Renovierung bewohnt bleiben?', 'Das hängt von den betroffenen Räumen ab. Wir klären vorab, ob wir abschnittsweise arbeiten können und welche Räume frei sein müssen.'],['Welche Maße benötigen Sie für einen neuen Boden?', 'Länge und Breite der Räume, ein Foto des aktuellen Belags und ein Hinweis auf Schwellen oder Treppen helfen bei der Einschätzung.']],
 hint:'Z. B. 35 m² Laminat verlegen, alter Boden noch vorhanden.'},
 {photo:'garten',alt:'Hortensien und Gräser in einem eingefassten Beet',
 intro:'Vom Rückschnitt einer einzelnen Hecke bis zur Neuanlage des Gartens übernehmen wir Arbeiten rund ums Grundstück. Auch regelmäßige Pflege können Sie anfragen.',
 example:'Ein schmaler Streifen am Haus soll pflegeleichter werden. Wir fassen das Beet ein, bereiten den Boden vor und setzen passende Stauden und Gräser.',
 works:[['Laufende Pflege','Rasen mähen, Hecken schneiden, Beete pflegen und Grünflächen für die nächste Saison vorbereiten.'],['Bäume und Bepflanzung','Baumpflege, Rückschnitt, Baumfällungen nach Prüfung der örtlichen Voraussetzungen, Pflanzarbeiten und neue Rasenflächen.'],['Über das Jahr','Landschaftspflege, Laubarbeiten und Winterdienst für Wege, Zufahrten und Hauseingänge.']],
 questions:[['Ist regelmäßige Gartenpflege möglich?', 'Ja. Teilen Sie uns die Grundstücksgröße, die gewünschten Arbeiten und den passenden Rhythmus mit.'],['Was passiert mit dem Grünschnitt?', 'Sagen Sie uns, ob der Schnitt auf dem Grundstück bleiben oder mitgenommen werden soll. Wir berücksichtigen das bei der Planung.']],
 hint:'Z. B. eine 15 m lange Hecke kürzen und den Schnitt mitnehmen.'},
 {photo:'sichtschutz',alt:'Holzsichtschutz und Außendusche im Garten',
 intro:'Wir gestalten Zufahrten, Gartenwege und geschützte Sitzplätze. Auch Aushub, Rückbau und die Vorbereitung des Untergrunds können Sie mit anfragen.',
 example:'Die Einfahrt bekommt ein neues Pflaster. Dazu werden die alten Steine aufgenommen, der Unterbau geprüft und die Fläche samt Einfassung neu verlegt.',
 works:[['Pflaster und Naturstein','Gartenwege, Terrassen, Stellplätze, Einfahrten und Einfassungen aus Pflaster oder Naturstein.'],['Holz und Wasser','Zaunbau, Sichtschutz, Carports, Teich- und Poolbau sowie Dachbegrünung.'],['Erdarbeiten','Baggerarbeiten, Baugrubenaushub, Abbruch und Vorbereitung der Flächen für den weiteren Aufbau.']],
 questions:[['Wie schätzen Sie den Aufwand für eine Einfahrt ein?', 'Fläche, gewünschter Belag und Zustand des Unterbaus sind entscheidend. Ein Foto der Zufahrt und ungefähre Maße sind ein guter Anfang.'],['Können Sie auch bei schmalen Zugängen arbeiten?', 'Geben Sie uns die Breite der engsten Stelle und mögliche Hindernisse durch. Wir prüfen, welche Geräte auf das Grundstück passen.']],
 hint:'Z. B. eine Einfahrt von 40 m² neu pflastern, Zufahrt über die Straße.'},
 {photo:'reinigung',alt:'Fensterreinigung mit Tuch und Sprühflasche',
 intro:'Fenster, Pflaster und Fassaden brauchen je nach Material unterschiedliche Pflege. Mit einem Foto können wir Verschmutzung und Zugang vor dem ersten Termin besser einschätzen.',
 example:'Nach dem Winter sind die Wege am Haus belegt. Wir sehen uns Oberfläche und Fugen an und stimmen die Reinigung auf das vorhandene Pflaster ab.',
 works:[['Glas und Fenster','Fensterflächen, Rahmen und zugängliche Verglasungen für Wohnungen, Häuser und Gewerbe.'],['Haus und Dach','Fassadenreinigung, Dachreinigung und das Säubern von Dachrinnen nach Prüfung der Zugänglichkeit.'],['Wege und Abflüsse','Reinigung von Pflastersteinen, Terrassen und Einfahrten sowie Abfluss- und Rohrreinigung.']],
 questions:[['Welche Angaben helfen bei der Fensterreinigung?', 'Geben Sie uns Anzahl, ungefähre Größe, Etage und die Zugänglichkeit der Fenster an.'],['Kann ich mehrere Flächen zusammen anfragen?', 'Ja, zum Beispiel die Einfahrt und die Terrasse. Fügen Sie nach Möglichkeit je ein Foto der unterschiedlichen Oberflächen bei.']],
 hint:'Z. B. acht Fenster im Erdgeschoss innen und außen reinigen.'},
 {photo:'regale',alt:'Eingepasste Holzregale in einer kleinen Vorratskammer',
 intro:'Ein Regal passt nicht in die Nische, eine Tür schleift oder ein Möbelstück wartet auf den Aufbau? Wir kümmern uns auch um einzelne Reparaturen und Montagen.',
 example:'Aus einem kleinen Abstellraum soll eine Vorratskammer werden. Wir nehmen die Nischen auf und montieren Regalböden so, dass Steckdosen und Geräte zugänglich bleiben.',
 works:[['Möbel und Regale','Möbel aufbauen, Schränke ausrichten, Regale und Zubehör anbringen.'],['Türen und Fenster','Klemmende Türen einstellen, Beschläge prüfen und kleinere Ausbesserungen an Fenstern und Rahmen übernehmen.'],['Kleine Reparaturen','Schäden in Haus und Wohnung beheben und den Umfang von Sanitärarbeiten im Vorfeld klären.']],
 questions:[['Können mehrere Kleinigkeiten an einem Termin erledigt werden?', 'Schicken Sie eine kurze Liste mit Fotos. So können wir Material und Aufwand gemeinsam planen.'],['Soll ich Ersatzteile selbst kaufen?', 'Am besten klären wir das vorab. Ein Foto des Bauteils und die Modellbezeichnung helfen dabei.']],
 hint:'Z. B. zwei Regale anbringen und die Balkontür einstellen.'},
 {photo:'umzug',alt:'Umzugskartons in einem leeren Zimmer',
 intro:'Ob ein einzelner Schrank umzieht oder eine ganze Wohnung geräumt werden soll, wir planen Transport, Abbau und Entrümpelung nach Ihren Vorgaben.',
 example:'Vor der Wohnungsübergabe sollen Möbel an eine neue Adresse, die alte Küche abgebaut und der Keller geräumt werden. Wir halten vorab fest, was wohin kommt.',
 works:[['Entrümpelung','Keller, Dachböden, Wohnungen und Gewerbeflächen räumen, Haushalts- und Betriebsauflösungen sowie Sperrmüllabholung.'],['Transport','Private Umzüge, Möbeltransporte und der Transport einzelner sperriger Gegenstände.'],['Ab- und Aufbau','Küchen abbauen, Möbel zerlegen, transportieren und am neuen Ort wieder montieren.']],
 questions:[['Welche Angaben brauchen Sie für einen Umzug?', 'Nennen Sie uns Start- und Zielort, Etagen, Aufzüge, die ungefähre Menge und Ihren Wunschtermin.'],['Kann ich einzelne Stücke behalten?', 'Ja. Wir stimmen vor der Räumung ab, was bleibt, was transportiert wird und was entsorgt werden soll.']],
 hint:'Z. B. Keller mit etwa 12 m² räumen, Zugang über die Treppe.'}
]
const examples=[
 'Wir verlegen Böden, ziehen Trockenbauwände ein und renovieren Bäder.',
 'Wir schneiden Hecken, legen Beete an und übernehmen die Rasenpflege.',
 'Wir pflastern Einfahrten, setzen Zäune und heben Baugruben aus.',
 'Wir reinigen Fenster, Dachrinnen, Fassaden und gepflasterte Wege.',
 'Wir montieren Regale und Möbel, richten Türen aus und wechseln Beschläge.',
 'Wir räumen Keller und Wohnungen, bauen Küchen ab und transportieren Möbel.'
]
export const offerings=services.map((service,i)=>({...service,...details[i],index:i,brief:examples[i]}))
export const projects=[
 {name:'Wohnen unter dem Dach',category:'Innenausbau',image:'dachgeschoss',extra:'ausbau',service:0,desc:'Die sichtbaren Holzbalken geben dem hellen Dachraum seine Form. Der Boden in Holzoptik läuft bis in die niedrigen Nischen unter der Schräge.'},
 {name:'Ein geschützter Platz im Garten',category:'Zaunbau',image:'sichtschutz',extra:'zaun',service:2,desc:'Waagerechte Holzleisten schirmen die Gartendusche ab. Kies, Gräser und die dunklen Pfosten fassen den kleinen Bereich ein.'},
 {name:'Raum für Vorräte',category:'Montage',image:'regale',extra:null,service:4,desc:'Regalböden auf drei Seiten nutzen den schmalen Raum bis in die Ecken. Unter dem Fenster bleibt Platz für die Arbeitsfläche.'},
 {name:'Blüten am Gartenweg',category:'Gartenbau',image:'garten',extra:null,service:1,desc:'Weiße Hortensien, hohe Gräser und violette Blüten staffeln das Beet direkt neben dem schmalen Weg.'},
 {name:'Ein Bad mit klaren Linien',category:'Badrenovierung',image:'bad',extra:null,service:0,desc:'Helle Flächen treffen auf dunkle Armaturen. Die bodennahe Dusche und der kompakte Waschplatz lassen die Mitte des Bades frei.'},
 {name:'Pool zwischen Gräsern',category:'Außenanlagen',image:'pool',extra:'poolabend',service:2,desc:'Eine Einfassung aus hellem Kies folgt der runden Beckenkante. Abends zeichnet die Beleuchtung die Kontur des Pools nach.'}
]
