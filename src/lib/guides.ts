import type { Questions } from './content'

export interface Guide {
 slug:string
 service:number
 label:string
 title:string
 description:string
 heading:string
 answer:string
 image:string
 alt:string
 symbol?:boolean
 chapter:string
 sections:Questions
 example:string
 questions:Questions
 hint:string
}

export const guides:Guide[]=[
 {
  slug:'boden-verlegen',service:0,label:'Boden verlegen',
  title:'Boden verlegen in Eching – Fläche und Kosten',
  description:'Wie viel Boden braucht ein Zimmer? Fläche in m² berechnen und klären, wie Altbelag, Untergrund und Sockelleisten das Angebot beeinflussen.',
  heading:'Was kostet es, einen neuen Boden verlegen zu lassen?',
  answer:'Die Fläche allein reicht für den Preis nicht aus. Entscheidend ist auch, ob der alte Belag entfernt werden muss, wie eben der Untergrund ist und welche Abschlüsse an Türen und Wänden nötig sind.',
  image:'dachgeschoss',alt:'Neuer Boden bis unter die Dachschräge im ausgebauten Dachgeschoss',
  chapter:'Welche Maße braucht der Bodenleger?',
  sections:[
   ['Bodenfläche je Zimmer','Messen Sie Länge und Breite direkt am Boden. Teilen Sie einen L-förmigen Raum in zwei Rechtecke und addieren Sie die Flächen. Unter einer Dachschräge zählt für den Belag auch der niedrige Teil, den Sie belegen möchten.'],
   ['Sockelleisten und Türen','Für die Leisten zählen die laufenden Meter entlang der Wände. Ziehen Sie Türöffnungen ab und messen Sie die Seiten von Nischen mit. Notieren Sie auch, wo der neue Boden an Fliesen oder eine Treppenstufe anschließt.'],
   ['Altbelag und Untergrund','Ein lose verlegter Teppich lässt sich anders aufnehmen als ein vollflächig verklebter Boden. Falls Sie die Befestigung nicht kennen, reicht zunächst ein Foto vom Rand oder von einer vorhandenen Türschwelle.']
  ],
  example:'Ein Zimmer mit 5 × 4 m hat 20 m² Bodenfläche. Bei einer Türöffnung von 90 cm bleiben von 18 m Wandlänge rund 17,1 m für Sockelleisten. Verschnitt ist dabei noch nicht eingerechnet.',
  questions:[
   ['Wie viel Verschnitt soll ich einplanen?','Das hängt vom Format der Dielen, der Verlegerichtung und dem Grundriss ab. Geben Sie uns die reine Fläche und, falls schon ausgewählt, die Maße des Belags. Wir können dann die benötigte Menge mit Ihnen abstimmen.'],
   ['Kann ich Laminat oder Parkett selbst besorgen?','Geben Sie bei der Anfrage an, was bereits vorhanden ist. Die Produktbezeichnung, die Zahl der Pakete und die Quadratmeter pro Paket helfen beim Abgleich mit der Raumgröße.'],
   ['Muss das Zimmer leer sein?','Für die Verlegung brauchen wir eine freie Arbeitsfläche. Nennen Sie große Möbel, die im Raum bleiben müssen. Dann lässt sich klären, ob eine Verlegung in Abschnitten möglich ist.']
  ],
  hint:'Z. B. 20 m² Laminat in Eching, Teppich entfernen und Sockelleisten anbringen.'
 },
 {
  slug:'hecke-schneiden',service:1,label:'Hecke schneiden',
  title:'Hecke schneiden lassen in Eching – Maße und Grünschnitt',
  description:'Heckenlänge, Schnitthöhe und Zugang richtig angeben. So planen Sie den Heckenschnitt in Eching mit oder ohne Abtransport des Grünschnitts.',
  heading:'Wie messe ich meine Hecke für ein Angebot aus?',
  answer:'Geben Sie Länge, Höhe und Breite der Hecke in Metern an. Dazu kommen die gewünschte Höhe nach dem Schnitt und die Seiten, die gekürzt werden sollen. Ein Foto entlang der Hecke zeigt, wie gut sie zugänglich ist.',
  image:'hecke',alt:'Geschnittene Hecke zwischen einem Rasen und der Straße',
  chapter:'Was beeinflusst den Aufwand beim Heckenschnitt?',
  sections:[
   ['Eine Seite oder beide Seiten','Eine Hecke am Zaun ist oft nur von der Gartenseite erreichbar. Beschreiben Sie, ob die Außenseite an einen Gehweg, einen Zaun oder das Nachbargrundstück grenzt und von wo aus gearbeitet werden kann.'],
   ['Form erhalten oder Höhe ändern','Für einen Pflegeschnitt genügt meist der Hinweis, dass die neuen Triebe gekürzt werden sollen. Soll die Hecke deutlich niedriger werden, nennen Sie die heutige und die gewünschte Höhe. Wir klären vorab, welcher Schnitt zum vorgesehenen Termin möglich ist.'],
   ['Schnittgut sammeln und mitnehmen','Wenn Sie den Schnitt im Garten verwerten, nennen Sie den Ablageplatz. Für den Abtransport sind die Entfernung zum Fahrzeug und schmale Tore oder Stufen auf dem Weg wichtig.']
  ],
  example:'Eine 12 m lange Hecke verläuft am Gartenzaun und biegt dann für weitere 5 m um die Ecke. Für die Anfrage zählen insgesamt 17 laufende Meter. Auf dem kurzen Stück soll nur die Gartenseite geschnitten werden.',
  questions:[
   ['Was mache ich, wenn die Hecke unterschiedlich hoch ist?','Teilen Sie die Hecke in Abschnitte ein. Für jeden Abschnitt genügen die ungefähre Länge und eine Spanne für die Höhe. Schätzen Sie hohe Stellen vom Boden aus.'],
   ['Kann ich den Grünschnitt selbst entsorgen?','Ja. Teilen Sie uns mit, ob das Schnittgut gesammelt auf dem Grundstück bleiben oder mitgenommen werden soll. So lässt sich der Abtransport im Angebot getrennt berücksichtigen.'],
   ['Ist eine regelmäßige Pflege möglich?','Ja. Beschreiben Sie, ob Sie nur die Hecke schneiden lassen möchten oder auch Rasen und Beete gepflegt werden sollen. Den Rhythmus stimmen wir mit Ihnen ab.']
  ],
  hint:'Z. B. 17 m Hecke, etwa 2 m hoch, Oberseite und Gartenseite schneiden, Schnittgut mitnehmen.'
 },
 {
  slug:'einfahrt-pflastern',service:2,label:'Einfahrt pflastern',
  title:'Einfahrt pflastern in Eching – Kosten und Unterbau',
  description:'Wann genügt es, Pflaster neu zu setzen? So beschreiben Sie Senken, Unterbau, Zufahrt und Flächengröße für ein Angebot in Eching und Umgebung.',
  heading:'Muss die ganze Einfahrt neu gepflastert werden?',
  answer:'Sind nur einzelne Steine locker und ist die übrige Fläche eben, kommt eine örtliche Reparatur infrage. Bei tiefen Fahrspuren oder wiederkehrenden Senken sollte zuerst geklärt werden, wie tragfähig der Unterbau ist.',
  image:'einfahrt',alt:'Gepflasterte Einfahrt vor einer Garage mit Einfassung um ein Beet',
  chapter:'Was bestimmt die Kosten fürs Pflastern?',
  sections:[
   ['Fläche und Nutzung','Messen Sie die Zufahrt und zusätzliche Stellplätze getrennt. Nennen Sie die Fahrzeuge, die dort regelmäßig stehen oder fahren. Ein schmaler Gehweg und eine befahrene Fläche stellen unterschiedliche Anforderungen an den Aufbau.'],
   ['Bestehendes Pflaster','Sollen die vorhandenen Steine wiederverwendet werden? Dafür müssen sie aufgenommen, sortiert und gegebenenfalls gereinigt werden. Für die Planung hilft ein Foto von Kanten, beschädigten Stellen und dem Verlegemuster.'],
   ['Anschlüsse und Wasserablauf','Fotografieren Sie den Übergang zur Straße, das Garagentor und vorhandene Rinnen. Wenn sich nach Regen Wasser sammelt, zeigt ein Bild der Pfützen, welche Bereiche genauer angesehen werden sollten.']
  ],
  example:'Eine 3 m breite und 8 m lange Zufahrt hat 24 m². Ein zusätzlicher Stellplatz von 2,5 × 5 m bringt die Fläche auf 36,5 m², sofern sich die beiden Flächen nicht überschneiden.',
  questions:[
   ['Welche Fotos helfen bei einer abgesackten Einfahrt?','Eine Gesamtansicht vom Straßenrand und eine seitliche Aufnahme der Senke zeigen Lage und Ausmaß. Nennen Sie auch, ob die Stelle schon einmal ausgebessert wurde.'],
   ['Was ist bei einem schmalen Gartentor wichtig?','Messen Sie die freie Breite bei geöffnetem Tor. Geben Sie an, ob dahinter eine Stufe, ein enger Knick oder ein längerer Weg bis zur Fläche folgt.'],
   ['Kann eine Reinigung ausreichen?','Wenn die Steine fest liegen und es vor allem um Beläge oder Verfärbungen geht, kann eine Pflasterreinigung genügen. Lose Kanten oder Senken lassen sich damit nicht beheben.']
  ],
  hint:'Z. B. 36,5 m² Einfahrt, Senke vor der Garage, vorhandene Steine möglichst wiederverwenden.'
 },
 {
  slug:'fensterreinigung',service:3,label:'Fenster reinigen',
  title:'Fensterreinigung in Eching – Fenster zählen und anfragen',
  description:'Was zählt als Fensterflügel und was als Festverglasung? Mit einer kurzen Liste von Glasflächen, Rahmen und Etagen die Fensterreinigung anfragen.',
  heading:'Wie zähle ich Fenster für eine Reinigung?',
  answer:'Zählen Sie pro Raum die einzelnen Flügel und fest eingebauten Glasflächen. Schreiben Sie Balkontüren und große Schaufenster separat auf. Geben Sie an, ob innen, außen oder auf beiden Seiten gereinigt werden soll.',
  image:'reinigung',alt:'Fensterglas wird mit einem Tuch gereinigt',symbol:true,
  chapter:'Was gehört zur Fensterreinigung?',
  sections:[
   ['Glasflächen nach Größe sortieren','Ein Fenster mit zwei beweglichen Flügeln und einem festen Oberlicht lässt sich als „zwei Flügel und ein Oberlicht“ beschreiben. Bei vielen gleichen Fenstern genügt ein Beispielmaß mit der Stückzahl.'],
   ['Rahmen und Fensterbänke','Schreiben Sie dazu, ob auch Rahmen, die Innenkanten der geöffneten Fenster und Fensterbänke gereinigt werden sollen. Erwähnen Sie Rückstände von Aufklebern oder Malerarbeiten gesondert.'],
   ['Zugang zur Außenseite','Welche Fenster lassen sich nach innen öffnen? Welche liegen über einem Vordach oder sind fest verglast? Bei einem Ladenlokal ist außerdem hilfreich, wann der Eingangsbereich frei ist.']
  ],
  example:'Drei zweiflügelige Fenster im Wohnzimmer ergeben sechs Flügel. Dazu kommen eine Balkontür und ein festes Küchenfenster. Alle Glasflächen sollen beidseitig gereinigt werden, die Rahmen nur innen.',
  questions:[
   ['Muss ich jede Scheibe ausmessen?','Nein. Für eine erste Einschätzung reichen ungefähre Maße je Fenstertyp. Ein Foto der gesamten Fensterfront ist bei ungewöhnlichen Formen besonders hilfreich.'],
   ['Können auch Schaufenster gereinigt werden?','Ja. Nennen Sie die Breite und Höhe der Glasfront, die Zahl der Türen und Ihre Öffnungszeiten. Wir sprechen ab, wann die Reinigung in den Betriebsablauf passt.'],
   ['Was ist mit Fenstern im Obergeschoss?','Geben Sie die Etage an und beschreiben Sie, wie sich das Fenster öffnen lässt. Die Erreichbarkeit von außen klären wir vor dem Termin.']
  ],
  hint:'Z. B. sechs Flügel, eine Balkontür und ein festes Fenster im ersten Stock, innen und außen.'
 },
 {
  slug:'regale-montieren',service:4,label:'Regale montieren',
  title:'Regale montieren lassen in Eching – Nischen ausmessen',
  description:'So messen Sie eine Nische für Regalböden aus und halten Platz für Türen, Steckdosen und Geräte frei. Mit Beispiel aus einer Vorratskammer.',
  heading:'Wie messe ich eine Nische für Regalböden aus?',
  answer:'Messen Sie die Breite unten, in der Mitte und oben. Notieren Sie alle drei Maße und die nutzbare Tiefe auf beiden Seiten. Eine Skizze mit Fenster, Tür und Steckdosen zeigt, wo die Böden Platz haben.',
  image:'regale',alt:'Regalböden an drei Wänden einer Vorratskammer mit Fenster',
  chapter:'Was sollte vor der Montage feststehen?',
  sections:[
   ['Den Raum bei geöffneter Tür prüfen','Öffnen Sie Tür und Fenster vollständig. Messen Sie, wie weit Griffe oder Flügel in den Raum ragen. Der tiefste mögliche Regalboden ist nicht immer der praktischste, wenn er den Durchgang einengt.'],
   ['Die größten Gegenstände einplanen','Messen Sie die höchste Kiste und das tiefste Gerät, das Sie unterbringen möchten. Notieren Sie, welche Gegenstände besonders schwer sind. Auch zum Herausheben einer Kiste braucht es Platz nach oben.'],
   ['Wand und vorhandene Teile beschreiben','Schicken Sie ein Foto der Nische und, falls vorhanden, die Produktbezeichnung des Regals. Wenn Ihnen der Wandaufbau unbekannt ist, lassen Sie die Angabe offen. Die Befestigung klären wir vor der Montage.']
  ],
  example:'In der abgebildeten Vorratskammer laufen Regalböden über drei Wände. Unter dem Fenster bleibt eine Arbeitsfläche frei. Für eine ähnliche Aufteilung sind die Höhe der Fensterbank und die Position der Steckdosen entscheidend.',
  questions:[
   ['Welches Maß gebe ich an, wenn die Wand schief ist?','Geben Sie alle gemessenen Breiten mit ihrer jeweiligen Höhe an. Bei einer unregelmäßigen Nische prüfen wir das endgültige Maß vor dem Zuschnitt.'],
   ['Reicht ein Foto vom aufgebauten Regal?','Bei einem vorhandenen Regal hilft zusätzlich eine Aufnahme der Halterungen. Für einen Bausatz sind die Modellbezeichnung und ein Foto der Verpackung oder Anleitung nützlich.'],
   ['Kann ich weitere Kleinreparaturen dazunehmen?','Ja. Schreiben Sie die einzelnen Arbeiten kurz dazu, etwa eine klemmende Schranktür oder einen losen Griff. Wir prüfen, was sich in einem Termin erledigen lässt.']
  ],
  hint:'Z. B. drei Regalböden in einer 115 cm breiten Nische, Fenster rechts, Böden bereits vorhanden.'
 },
 {
  slug:'keller-entruempeln',service:5,label:'Keller entrümpeln',
  title:'Keller entrümpeln in Eching – Ablauf und Kosten',
  description:'Welche Angaben braucht Dari Handwerk für eine Kellerräumung? Umfang, Trageweg und Abtransport einschätzen und örtliche Wertstoffhöfe finden.',
  heading:'Was kostet eine Kellerentrümpelung?',
  answer:'Für die Kosten zählen vor allem die Menge und Art der Gegenstände, der Trageweg und die Entsorgung. Ein fast leerer Keller mit einem schweren Schrank kann mehr Arbeit machen als ein gleich großer Raum mit wenigen Kartons.',
  image:'umzug',alt:'Umzugskartons und Möbel in einem Zimmer',symbol:true,
  chapter:'Wie bereite ich die Räumung vor?',
  sections:[
   ['Was bleibt, was zieht um, was kommt weg?','Markieren Sie Gegenstände, die im Keller bleiben sollen. Legen Sie für Möbel, die an eine andere Adresse gehen, eine eigene Liste an. Nennen Sie auch dort Etage und Aufzug.'],
   ['Menge und Material zeigen','Fotografieren Sie den Keller von der Tür aus und, wenn zugänglich, aus der gegenüberliegenden Ecke. Zählen Sie große Stücke wie Schränke, Fahrräder und Elektrogeräte einzeln auf. Erwähnen Sie Farben oder unbekannte Stoffe separat, damit wir die Annahme vorab klären können.'],
   ['Den Weg zum Fahrzeug beschreiben','Eine enge Kellertreppe oder ein langer Weg durch den Innenhof kann den Aufwand erheblich verändern. Geben Sie an, ob ein Aufzug vorhanden ist und wie nah ein Fahrzeug an den Eingang kommt.']
  ],
  example:'Ein Kellerabteil mit 8 m² ist halb gefüllt. Zwei Fahrräder bleiben, ein Schrank muss zerlegt werden und zwölf Kartons sollen weg. Vom Kellereingang sind es etwa 25 m bis zum Stellplatz.',
  questions:[
   ['Kann ich vorab selbst etwas wegbringen?','Ja. Klären Sie mit der örtlichen Sammelstelle, welche Gegenstände sie von Privathaushalten annimmt. Teilen Sie uns anschließend mit, was für die Räumung übrig bleibt.'],
   ['Muss ich die Möbel vorher zerlegen?','Den Abbau können Sie mit anfragen. Beschreiben Sie große Stücke und die engste Stelle auf dem Trageweg, damit wir den Abbau einplanen können.'],
   ['Wie plane ich eine Räumung vor der Wohnungsübergabe?','Nennen Sie den Übergabetermin und den frühesten Tag, an dem der Keller zugänglich ist. Schreiben Sie dazu, wer vor Ort aufschließt und welche Räume zusätzlich geräumt werden sollen.']
  ],
  hint:'Z. B. Kellerabteil mit 8 m², ein Schrank und zwölf Kartons, Treppe ohne Aufzug.'
 }
]

export const guideLink=(g:Guide)=>'/ratgeber/'+g.slug+'/'
