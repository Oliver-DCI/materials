## 🚀 Next.js Rendering Strategien

In React "pur" (Vite/CRA) passiert fast alles im Browser (**Client-Side Rendering**). In Next.js entscheiden wir pro Seite (oder Komponente), wann und wo das HTML erzeugt wird.

### 1. Static Site Generation (SSG) – "Der Vorratsspeicher"

Stell dir vor, du kochst ein Essen vor und frierst es ein. Wenn du Hunger hast, musst du es nur aus dem Tiefkühler nehmen – das geht blitzschnell.

- **Wann:** Beim **Build-Prozess** (wenn du `npm run build` oder `bun run build` tippst).
- **Vorteil:** Extrem schnell, da fertige HTML-Dateien auf einem Server (CDN) liegen. Perfekt für SEO.
- **Anwendungsfall:** Blogs, Dokumentationen, Marketing-Seiten.

---

### 2. Server-Side Rendering (SSR) – "Das À-la-carte-Restaurant"

Hier wird nichts vorgekocht. Sobald ein Nutzer die Seite aufruft, stellt sich der Server in die Küche und bereitet die Seite frisch zu.

- **Wann:** Bei **jeder einzelnen Anfrage** (Request).
- **Vorteil:** Die Daten sind immer brandaktuell. Der Browser bekommt fertiges HTML, was gut für SEO ist.
- **Anwendungsfall:** Personalisierte Dashboards, Seiten mit Live-Daten (z. B. Aktienkurse).

```tsx
// ### app/products/page.tsx
// ## Diese Komponente ist automatisch eine Server Component
export default async function ProductPage() {
  // Daten holen passiert direkt auf dem Server!
  const res = await fetch("https://api.example.com/products/1");
  const product = await res.json();

  return (
    <main style={{ padding: "20px" }}>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
    </main>
  );
}
```

---

### 3. Incremental Static Regeneration (ISR) – "Das Buffet"

Die "Geheimwaffe" von Next.js. Es ist wie SSG, aber mit einem Verfallsdatum. Die Seite ist statisch, wird aber im Hintergrund nach einem bestimmten Zeitintervall (z. B. alle 60 Sekunden) neu generiert, wenn Nutzer sie besuchen.

- **Wann:** Statisch generiert, aber **periodisch aktualisiert**.
- **Vorteil:** Man hat die Geschwindigkeit von SSG, aber die Daten bleiben (fast) aktuell, ohne die gesamte Seite neu bauen zu müssen.
- **Anwendungsfall:** News-Portale, Produktseiten im E-Commerce.

---

### 4. Client-Side Rendering (CSR) – "Selber kochen"

Das ist das klassische React-Gefühl. Der Server schickt nur ein leeres Gerüst und ein dickes Paket JavaScript. Der Browser des Nutzers muss dann die Daten laden und die UI bauen.

- **Wann:** Erst im **Browser** des Nutzers.
- **Besonderheit:** In Next.js nutzt du dafür die Direktive `'use client'`.
- **Anwendungsfall:** Interaktive Elemente wie Suchleisten, Modals oder private Profilbereiche, die kein SEO benötigen.

```tsx
// components/AlertButton.tsx
"use client";

export default function AlertButton() {
  return <button onClick={() => alert("Hallo Welt")}>Klick mich!</button>;
}
```

---

### Zusammenfassung: Welche Strategie wann?

| Strategie | Wann wird HTML erstellt? | Performance       | SEO              |
| --------- | ------------------------ | ----------------- | ---------------- |
| **SSG**   | Einmalig beim Build      | 🚀 Extrem schnell | ✅ Sehr gut      |
| **SSR**   | Bei jedem Klick/Request  | 🐢 Langsamer      | ✅ Sehr gut      |
| **ISR**   | Build + Update-Intervall | 🚀 Schnell        | ✅ Sehr gut      |
| **CSR**   | Live im Browser          | ⏳ Initial warten | ❌ Eingeschränkt |



> **Pro-Tipp für React-Umsteiger:** In Next.js (App Router) sind standardmäßig alle Komponenten **Server Components**. Das bedeutet, sie versuchen erst mal, auf dem Server zu rendern. Nur wenn du Interaktivität (wie `useState` oder `useEffect`) brauchst, sagst du Next.js explizit mit `'use client'`, dass hier CSR gefragt ist.
