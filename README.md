# Vue & Nuxt Lernpfad für React/Next-Devs

Interaktive, statische Lernseite (ohne Build-Schritt), die die Grundlagen von **Vue.js 3** und **Nuxt 4** kompakt vermittelt – immer im direkten Vergleich zu **React** und **Next.js**.

## Starten

`index.html` im Browser öffnen – oder lokal ausliefern:

```bash
python3 -m http.server 5178
# → http://localhost:5178
```

## Inhalt

- **Teil 1 – Vue für React-Devs:** mentales Modell, SFC, Reaktivität, Template-Direktiven, Props/Emits/`defineModel`, Slots, Watcher & Lifecycle, Composables, Provide/Inject & Pinia
- **Teil 2 – Nuxt für Next-Devs:** Architektur & Struktur, Routing/Layouts/Middleware, Data Fetching, Nitro-Server-Routen, Rendering-Modi & `routeRules`, SEO/Config/Plugins/Module, Fehler/Testing/Deployment
- **Teil 3 – Praxis:** Mini-Projekt mit abhakbaren Schritten
- Spickzettel (React→Vue, Next→Nuxt) und kuratierte Ressourcen (EN/DE)

## Features

- Code-Vergleiche nebeneinander, Stolperfallen, Mini-Quiz pro Session
- Fortschritt, Quizantworten und Notizen im `localStorage` (Export/Import als JSON)
- Live-Demos mit echtem Vue und „▶ Playground“-Links zum offiziellen Vue SFC Playground
- Suche, Dark/Light-Mode, Tastaturnavigation (← / →)

Live-Demos und Syntax-Highlighting laden Vue bzw. highlight.js vom CDN.

## Struktur

| Datei | Inhalt |
| --- | --- |
| `index.html` | Grundgerüst |
| `styles.css` | Styles |
| `app.js` | Routing, Rendering, Fortschritt |
| `content-vue.js` | Sessions Teil 1 |
| `content-nuxt.js` | Sessions Teil 2 & 3 |
| `content-extra.js` | Spickzettel, Ressourcen, Live-Demos |
