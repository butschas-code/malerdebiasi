# Malergeschäft De Biasi – Website

Moderne, produktionsbereite Website für Malergeschäft De Biasi in Ebikon.

## Tech Stack

- Next.js 15, React 19, TypeScript
- Tailwind CSS
- Framer Motion (leichte Animationen)
- Lucide React (Icons)
- Vercel Deployment

## Entwicklung

```bash
npm install
npm run dev
```

Öffnen Sie [http://localhost:3000](http://localhost:3000).

## Deployment (Vercel)

1. Projekt auf GitHub pushen
2. Auf [vercel.com](https://vercel.com) importieren
3. Domain `debiasi.ch` verbinden (falls vorhanden)

## Hinweise für spätere Anpassungen

- **Kontaktformular:** Aktuell client-seitig. Für Produktion an E-Mail-Service (z.B. Resend, Formspree) oder CRM anbinden.
- **Öffnungszeiten:** Falls bekannt, in `data/business.ts` ergänzen und in Footer/Kontakt anzeigen.
- **Projektgalerie:** `app/projekte` nutzt Platzhalter-Bilder. Echte Vorher/Nachher-Fotos bei Bedarf einbinden.
- **Testimonials:** Keine öffentlichen Bewertungen gefunden. Bei Vorhandensein in `data/business.ts` ergänzen.

## Seitenstruktur

- `/` – Homepage
- `/dienstleistungen` – Alle Leistungen im Detail
- `/projekte` – Projektbeispiele
- `/kontakt` – Kontaktformular
- `/impressum` – Impressum (Platzhalter)
- `/datenschutz` – Datenschutz (Platzhalter)
