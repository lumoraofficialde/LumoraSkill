# LumoraSkill Section Library

Dieses Projekt ist eine kopierbare React/Vite-Section-Library fuer spaetere LumoraSkill-Websites aus Kundenlinks.

## Idee

- `src/sections/` enthaelt jede Landingpage-Section als eigenen React-Baustein.
- `src/sections/registry.ts` ist der Katalog aller verfuegbaren Sections.
- `src/templates/LandingPage.tsx` rendert eine Website aus einer Section-Reihenfolge.
- `src/lib/content.ts` ist der erste Ort fuer Texte, Links, Preise und Bilder.
- `public/assets/placeholders/` enthaelt kleine neutrale Fallback-Medien fuer die Preview.
- `examples/` enthaelt kundenspezifische Referenz-Assets, die nicht zum Skill-Kern gehoeren.

## Design-Regel

- Jede Seite verwendet genau einen seitenweiten Font-Modus aus `src/styles.css`: entweder den bisherigen Classic-Modus mit Inter oder den `behindLensBlog`-Modus mit Outfit.
- Wenn eine neue Seite erstellt wird, wird die Font für die komplette Seite vorab aus diesen zwei Modi gewählt. Keine Mischung pro Section und keine zufälligen komponentenspezifischen `font-family`-Overrides.
- Diese Fotoecke-Seite nutzt aktuell den `behindLensBlog`-Modus mit Outfit als globale Schrift.
- Neue Sections müssen ihre Hintergrundfarbe an die bestehende Seitenfläche anpassen. Keine dunkle oder helle Theme-Insel ohne ausdrückliche Vorgabe.
- Jede Section hat immer runde Außenkanten. Neue Sections dürfen keine eckigen 90-Grad-Außenkanten haben und sollen die globale Section-Rundung aus `src/styles.css` nutzen.
- Neue Video- oder Bildmedien für Sections werden passend zur Nische der Website generiert oder ausgewählt.
- Neue Section-Medien müssen farblich zur Seite passen. Bei Videos muss die Laufzeit zur eingesetzten Clip-Länge der Section passen.
- Wenn ein Bild statt eines Videos eingesetzt wird, darf es sich niemals bewegen. Keine Hover-Zooms, keine Parallax-Bewegung, kein Ken-Burns-Effekt, keine Slide- oder Scale-Animation auf dem Bild oder einem Bildcontainer.
- Wenn die Detail-Hero-Section oder eine ähnliche Fullscreen-Hero-Section verwendet wird, muss dafür immer ein neues nischenspezifisches Hero-Medium erstellt werden. Idealerweise ist es ein Video wie in der Original-Section, mindestens aber ein passendes generiertes Bild.
- Die Section `haulFooter` hat keinen vorgeschalteten `View Below`-Spacer und verwendet genau ein statisches Hintergrundbild. Keine zweite Overlay- oder Vordergrund-Bildfläche in dieser Section.
- Die Section `haulFooter` wird immer auf die jeweilige Seite/Nische umbenannt: sichtbarer Markenname, Logo, Copyright, Linkspalten und Buttons dürfen keine Prompt-Platzhalter wie `HAUL!`, `Company`, `Join Today` oder Fake-Links enthalten.
- `haulFooter` enthält nur tatsächliche Seitenlinks aus dem Projekt und der Nische, zum Beispiel Angebote, Preise, Kontakt, Öffnungszeiten, Impressum, Datenschutz oder AGB, wenn diese Seiten vorhanden sind. Die CTA-Buttons müssen zum jeweiligen Angebot passen, zum Beispiel Anrufen, Termin buchen, Preise ansehen oder Anfahrt öffnen.

## Asset-Regel fuer den Skill

- Der Skill-Kern bleibt kundneutral. Fotoecke-, MPU- oder andere Kundenmedien duerfen nicht hart in `src/lib/assets.ts` importiert werden.
- `src/lib/assets.ts` ist ein generisches Asset-Manifest. Es zeigt auf kleine Placeholder unter `public/assets/placeholders/`.
- Kundenspezifische Medien gehoeren in das erzeugte Kundenprojekt oder als Referenz nach `examples/<kunde>/`, nicht in den Kern.
- Bei einer neuen Website aus einem Link muessen passende Assets pro Nische neu erzeugt, gescraped oder ausgewaehlt werden.
- Placeholder sind nur fuer Preview, Tests und leere Templates gedacht. Fuer finale Kundenseiten werden sie ersetzt.

## Taste-Integration

- `LumoraSkill` bleibt der Builder. Taste-Regeln laufen als Design-Qualitaetsschicht davor und danach.
- Standardmodus ist `practical`: klare lokale Kundenwebsite, echte Medien, wenig Motion.
- `premium` nutzt bei Bedarf Section-Previews und staerkere Art-Direction.
- `cinematic` ist nur fuer ausdruecklich kreative oder Awwwards-artige Projekte gedacht und darf nicht automatisch GSAP erzwingen.
- Die komprimierten Regeln liegen in `references/design-quality.md` und `references/preview-workflow.md`.

## Neue Sections

- Bestehende Sections werden immer zuerst angepasst.
- Neue Sections entstehen nur bei echtem Layout- oder Inhalts-Gap.
- Die Core-Library ist geschuetzt: Automationen und Kundenprojekte duerfen keine Sections automatisch in `src/sections/registry.ts` eintragen.
- Kundenspezifische Sonder-Sections bleiben standardmaessig `project-local` im erzeugten Kundenprojekt.
- Wiederverwendbare Sonder-Sections koennen als Candidate dokumentiert werden, werden aber nur nach manueller Review in die Core-Library promoted.
- Jede neue Section muss dem Contract in `references/section-creation.md` folgen.
- Taste ist dabei Qualitaetsfilter und Art-Direction, nicht die technische Basis fuer fremde Layout-Systeme.

## Neue Website daraus machen

1. Diesen Ordner kopieren und für das Kundenprojekt umbenennen.
2. In `package.json` den Projektnamen anpassen.
3. Design Read formulieren und Taste-Modus `practical`, `premium` oder `cinematic` waehlen.
4. Bestehende Sections zuerst pruefen; neue Sections nur projektlokal nach `references/section-creation.md` ergaenzen. Die Core-Registry nicht automatisch aendern.
5. Texte, Links und Preise in `src/lib/content.ts` austauschen.
6. Bilder/Videos fuer den Kunden neu erzeugen oder aus der Kundenquelle uebernehmen und im erzeugten Projekt eintragen.
7. `src/lib/assets.ts` nur als Manifest aktualisieren; keine alten Kundenassets direkt in den Skill-Kern importieren.
8. Supabase-Werte in `.env` setzen, wenn die Blog-Section echte Daten aus `blog_posts` laden soll.
9. Section-Reihenfolge in `src/templates/LandingPage.tsx` oder direkt beim Aufruf anpassen:

```tsx
<LandingPage sections={["woodnestHero", "about", "pricing", "features", "behindLensBlog", "cta", "haulFooter"]} />
```

## Sections

| Key | Datei | Zweck |
| --- | --- | --- |
| `woodnestHero` | `src/sections/WoodNestHeroSection.tsx` | Fullscreen-Hero nach WoodNest-Pattern |
| `hero` | `src/sections/HeroSection.tsx` | Hero mit Navigation und CTAs |
| `haulFooter` | `src/sections/HaulFooterSection.tsx` | Seitenbezogener Brand-Footer mit einer statischen Hintergrund-Bildfläche |
| `about` | `src/sections/AboutSection.tsx` | Intro mit Bildpaar |
| `method` | `src/sections/MethodSection.tsx` | Interaktive Service-Section mit Tabs |
| `metrics` | `src/sections/MetricsSection.tsx` | Kennzahlenleiste |
| `pricing` | `src/sections/PricingSection.tsx` | Leistungen und Angebote |
| `features` | `src/sections/FeaturesSection.tsx` | Generierte Medien-Features |
| `behindLensBlog` | `src/sections/BehindLensBlogSection.tsx` | Fotoecke-Ratgeber mit Supabase-Posts und Video-Hover |
| `cta` | `src/sections/CtaSection.tsx` | Abschluss-CTA |
| `footer` | `src/sections/FooterSection.tsx` | Footer-Navigation |
| `studioFooter` | `src/sections/StudioFooterSection.tsx` | Großer Footer im Card-Pattern |

## Supabase Blog

- SQL fuer Tabelle, Seed-Daten und RLS liegt in `supabase/blog_posts.sql`.
- Die Section liest `VITE_SUPABASE_URL` und `VITE_SUPABASE_ANON_KEY`.
- Ohne gesetzte Supabase-Variablen rendert `behindLensBlog` die gleichen Seed-Posts lokal als Preview-Fallback.

## Lokal starten

```bash
npm install
npm run dev
```

Falls du im Hauptrepo bereits `node_modules` hast, funktioniert `npm run dev` oft auch direkt. Fuer ein wirklich eigenstaendiges Projekt trotzdem einmal `npm install` im kopierten Ordner ausfuehren.
