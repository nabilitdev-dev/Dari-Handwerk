# Dari Handwerk

Astro erzeugt statische Seiten. Ein Cloudflare Worker verarbeitet die beiden POST-Endpunkte und liefert bei Bedarf HTML aus. Die private Vorschau hat den Versand und das Zählen von Kontakten deaktiviert. Telefon und WhatsApp öffnen echte Kontaktziele.

## Lokal mit Node 24

```sh
npm ci
npm test
npm run check
npm run build
node scripts/verify.mjs
npx wrangler d1 migrations apply DB --local
npm run preview
```

Unter http://127.0.0.1:8787/ läuft der komplette Testbetrieb. Nur für Layoutänderungen genügt `npm run dev`. Der Astro-Entwicklungsserver enthält die API nicht. Nach Änderungen für den vollständigen Test erneut bauen. Keine echten Kundendaten in der Vorschau verwenden.

## Pflege

- Texte, Projekte und häufige Fragen in `src/lib/content.ts`. Leistungen, Kontaktdaten und Einsatzorte in `src/lib/contact.ts`. Originale in `src/photos`. Astro erstellt die passenden WebP-Varianten.
- Die Branchenfotos stammen aus dem vom Auftraggeber freigegebenen [Profil](https://www.marktplatz-mittelstand.de/unterschleissheim/dari-handwerker-aYEX4Z.html). Die Symbolbilder von Pexels sind im Impressum verlinkt. Die Zeichnung der Häuser ist eine freie Illustration.
- Die Schriften werden lokal geladen. Die Lizenztexte liegen im öffentlichen Ordner.
- Die Datei `.openai/hosting.json` wird ausschließlich für die private Sites-Vorschau verwendet und ist für eigenes Hosting entbehrlich.

## Livebetrieb im eigenen Cloudflare-Konto

1. Anschrift, Inhaber, Firmierung und gegebenenfalls weitere Angaben prüfen, Impressum und Datenschutz für die tatsächliche Konfiguration fertigstellen. Der Live-Build erkennt den Hinweis `class="pending"` der Entwürfe. Im Testmodus bleiben alle Seiten auf noindex.
2. Die eigene Domain in Cloudflare einrichten und eine Absenderdomain bei [Resend](https://resend.com/docs/dashboard/domains/introduction) verifizieren. Der feste Empfänger steht in `src/lib/contact.ts`. Ein Foto darf maximal 3 MiB groß sein. Es werden höchstens drei JPG-, PNG- oder WebP-Dateien als Mailanhänge übernommen. Die Website speichert keine Kopie des Formulars oder der Fotos in D1.
3. Im eigenen Konto mit `npx wrangler login` anmelden und `npx wrangler d1 create dari-statistik` ausführen. Die Datenbank-ID ist `DARI_D1_ID`. Der lokale Platzhalter in `wrangler.jsonc` bleibt erhalten.
4. Den Worker `dari-handwerk` im eigenen Cloudflare-Konto anlegen. Mit `npx wrangler secret put RESEND_API_KEY`, `npx wrangler secret put MAIL_FROM` und `npx wrangler secret put RATE_SECRET` die drei geheimen Laufzeitwerte hinterlegen. MAIL_FROM ist die verifizierte Absenderadresse. RATE_SECRET ist ein zufälliger privater Wert mit mindestens 32 Bytes. Keine Schlüssel in Git ablegen.
5. Im eigenen privaten GitHub-Repository `SITE_URL` als vollständige HTTPS-Adresse und `DARI_D1_ID` als Actions-Variablen setzen. `CLOUDFLARE_API_TOKEN` und `CLOUDFLARE_ACCOUNT_ID` als Actions-Secrets hinterlegen. Die Veröffentlichung erfolgt erst mit der Variable `DARI_PUBLISH=true` per manueller Ausführung oder Push auf main. Der Workflow verknüpft die angegebene Domain als Custom Domain. Nur eine für dieses Projekt vorgesehene Adresse verwenden.
6. Im Live-Betrieb eine kontrollierte Testanfrage bis zum Posteingang prüfen. Ein von Resend akzeptierter Versand bestätigt noch keine Zustellung. Eingehende Fehlermeldungen in Resend beobachten.

## Statistik

```sql
SELECT day, service, kind, total FROM counters ORDER BY day DESC, service;
```

`telefon` und `whatsapp` zählen Klicks. `formular` zählt vom Maildienst angenommene Anfragen. Es gibt keine Benutzerprofile. Der kurzzeitige Zähler zur Begrenzung der Anfragen verwendet einen Hash pro Zeitfenster. Abgelaufene Zähler und IDs zur Deduplizierung werden bei der nächsten Anfrage entfernt.
