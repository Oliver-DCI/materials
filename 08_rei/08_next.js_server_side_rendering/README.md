# Next.js Tag 3: Server Site Rendering (SSR) & Fetching

In diesem Modul verlassen wir die Welt der statischen "Visitenkarten-Websites" und tauchen in das dynamische Web ein. Wir lernen, wie **Next.js** Daten effizient vom Server holt und sie modern darstellt.

**Lernziele für heute:**

- Daten ohne `useEffect` direkt auf dem Server abrufen. Das Ergebnis ist schneller, sicherer und SEO-freundlich.

- Eine Liste von Projekten anzeigen, die direkt vom Server kommt.

## 1. Themen für heute

- **Server-Side Fetching**
  - Daten werden **direkt auf dem Server** geladen
  - **Kein `useEffect`**, kein Client-State nötig
  - Ergebnis: **schneller**, **sicherer**, **SEO-freundlich**

- **Async Page Pattern**
  - Seiten sind normale **`async function Page()`**
  - Daten werden mit `await fetch()` oder DB-Zugriff geladen
  - HTML wird **fertig gerendert** an den Browser gesendet

- **Saubere Architektur**
  - **`app/`** → Routen & Pages
  - **`components/`** → UI-Bausteine
  - **`lib/`** → Business- & API-Logik
  - Logik ist **zentral**, wiederverwendbar und testbar

- **Zentralisierung der Logik**
  - Datenzugriffe in z. B. `lib/api.ts` auslagern
  - Pages bleiben **lesbar** und **übersichtlich**

- **User Experience (UX)**
  - `loading.tsx` zeigt **Skeletons oder Spinner**
  - Seite reagiert sofort, auch bei langsamen Requests
  - Professionelles Nutzergefühl ohne extra Client-Code

- **Best Practice Prinzip**
  - **Server zuerst denken**
  - Client-Code nur dort, wo **Interaktion nötig ist**
  - Weniger JavaScript im Browser = bessere Performance
