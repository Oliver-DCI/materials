# Next.js Tag 3: Server Components & Fetching

In diesem Modul verlassen wir die Welt der statischen "Visitenkarten-Websites" und tauchen in das dynamische Web ein. Wir lernen, wie Next.js Daten effizient vom Server holt und sie modern darstellt.

**Lernziele für heute:**
Daten ohne `useEffect` direkt auf dem Server abrufen. Das Ergebnis ist schneller, sicherer und SEO-freundlich.

- **Das "Async" Pattern:** Komponenten werden zu `async function Page()`.

- **Zentralisierung:** Logik in `lib/api.ts` auslagern.

- **User Experience:** Erstellen einer `loading.tsx`, um Skeletons oder Spinner während des Wartens anzuzeigen.

- **Server-Side Fetching:** Daten ohne `useEffect` oder Client-Status laden.
  - "Um Daten mit der fetchAPI abzurufen, wandeln Sie Ihre Komponente in eine asynchrone Funktion um und warten Sie auf den fetchAufruf.[1]"

- **Architektur:** Saubere Trennung von API-Logik (`lib`), UI (`components`) und Routen (`app`).

- **User Experience:** Ladezustände mit `loading.tsx` professionell überbrücken
