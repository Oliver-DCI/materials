# Next.js Tag-1 : Einführung & Boilerplate

![alt text](./assest/next.svg)

---

## Lernziele

- **Installation:** Next.js und Dateisystem
- **Struktur verstehen:** Was macht der `app/`-Ordner?
  - Ich erstelle einen Ordner im app-Verzeichnis, und wie von Zauberhand habe ich eine neue URL.
- **Erste Route:** Erstellen einer einfachen `page.tsx`.
  - Die erste Seite (`page.tsx`) erfolgreich im Browser sehen.

![alt text](./assest/ordner-struktur.png)

---

## Was ist Next.js?

- **Next.js** ist ein von Vercel erstellte React-Framework zur Entwicklung von Full-Stack Anwendungen.

- Es unterstützt serverseitiges Rendering, statische Seitengenerierung, API-Routen und vieles mehr.

- **Next.js** nutzt TypeScript für die Typüberprüfung und bietet eine sofort einsatzbereite Softwarearchitektur für den Aufbau und die Bereitstellung von testbaren Anwendungen.

---

## 1. **Warum soll man Next.js lernen?**

### 1.1 React ist **nur** eine UI-Bibliothek

- React ist eine UI-Bibliothek von JavaScript/TypeScript, die sich jedoch ausschließlich um die
  die Darstellung mit Komponenten kümmert. Um eine komplette App zu bauen, benötigt React zusätzliche Tools wie:
  - **Routering:** `react-router-dom` muss separat installiert un konfiguriert werden.
  - **State Management:** Tools wie `Redux`, `Zustand` oder `Context` API
  - **Build Konfiguration:** Manuelle Einrichtung von Webpack, Babel oder Vite Optimierung.
  - **Datenabruf:** keine Standarlösung für effizientes Server-Fetching.

### 1.2. Next.js = ( React + alles, was eine App braucht )

Wärend **React** die Bausteine für dein UI liefert, übernimmt **Next.js** die Rolle des Bauleiters.
Es kümmert sich um dei gesamte Infrastruktur (Server, Optimierung, Sicherheit).

- **Das "React Framework":** Next.js ist ein **kompletes Framework**. Es nimmt die schwierige Entscheidung ab und. erzwingt moderne Best Practices.

- **File-System Routing:** Keine komplizierten Route-Definitionen mehr. **Netx.js** nutzt das Dateisystem: jeder Ordner im `app`-Verzeichnis wird automatisch zu einer URL.

- **Integrierter Fulltstack-Ansatz:** Mit API-Routes schreibst du dein Backend im selben Projekt.

**Beispiel:** Die OrdnerStruktur im App_router

So einfach sieht die Struktur einer modernen Next.js-Anwendung aus:

```bash
root/
├── app/                    # Haupt-Routing-Verzeichnisnur (Nur Seiten, Layouts)
│   ├── layout.tsx          # Globales Layout (Navbar + Footer hier einbinden)
│   └── page.tsx            # Startseite (URL: /)
│   ├── about/.
│   │   └── page.tsx        # About-Seite (URL: /about)
│   ├── contact/
│   │   └── page.tsx        # Kontak-Seite (URL: /contact)
│   └── api/                # DER BACKEND-TEIL (Fullstack)
│       └── book/
│           └── route.ts    # API-Endpunkt (URL: /api/book)
```

## 2. Einsatzgebiete von Next.js

Next.js funkgiert als das "Schweizer Taschenmesser" für moderne Web-Architekturen:

- **Hochperformante Frontends:** Erstellung von Webseiten mit mit optimierten Core Web Viatls und und exzellentem **SEO** (Search Engine Optimization).

- **Serveless Backend-Integration:** Über `api`/-Routes lassen sich Datenbanken und Drittanbieter-Services direkt anbinden, ohne eine separate **Express.js**-Infrastruktur verwalten zu müssen.

- **Full-Stack-Applikationen:** Ideal für **Monorepos** in denen Front- und Backend innerhalb einer gemeinsamen Codebasis koexistieren.

- **E-Commerce & Content-Platformen:** Überall dort, wo KOnversionsraten und Sichbarkeit bie Google durch schnelle Ladezeiten kritisch sind.

## 2.1. Warum Next.js wählen(Das Lösungskonzept)?

Next.js löst die konzeptionellenm Schwächen klassicher **Single Page Applications** (**SPAs)**

- **Native SEO-Optimierung:** Während Standard-React-Apps oft "leer" an den Browser gelifert werden (**Client Side Rendering**), liefert Next.js vorkonfiguriertes HTML vom Server.
  - **Maximale Sichtbarkeit:** Durch **Server-Side Rendering** (**SSR**) garantiert Next.js eine optimale Indexierung durch Suchmaschinen-Crawler und einen klaren Wettbewerbsvorteil gegenüber reinen Client-Side-Apps.

- **Optimierung Peformance:** Durch automatisches **Code Splitting** wird der JavaScript-Bundle-Load minimiert. Der Nutzer lädt nur die Assets, die für die aktuelle Route notwendig sind.

- **Moderner Hybrid-Ansatz:** Next.js erlaubt die granulare Entscheidung zwischen **Server Components** (Sicher und schnell) und **Client Components**(interaktiv via `use client`)

## 3. Vor- und Nachteile

### 3.1 Vorteile

- **Integrierte Image Optimization:** die `next/image`-Komponent automatisiert Best Practices, dei manuell kaum umsetzbar wären.
  - **Format Komprimierung**: Automatische Ausliferung in modernen Formaten wie **Webp** oder **AVIF**.
  - **Visual Stability:** Verhindert **Layout Shifts**(CLS) durch reservierte Platzhalter.
  - **Lazi Loading:** Bilder werden erst geladen, wenn sie in den Viewport rücken.

- **Zero Configuration:** Native Unterstützung für **TypeScript**, **ESLint** und T**ailwind CSS**. Komplexe Build-Toolswie Turbopack oder Babel sind bereits optimal vorkonfiguriert.

- **Server Components & Edge Computing:** Code wird standardmäßig auf dem Server ausgeführt. Dies reduziert die Last auf dem Client-Gerät und verbessert die Sicherheit (z. B. Schutz von API-Keys).

- **Serverless API Routes:** Erstellung von skalierbaren Backend-Endpunkten als **Serverless Funktions**- Ideal für Authentifizierung, Webhooks oder Datenbank-Anfragen.

- **Top Dokumentation:** Die Dokumentation von Vercel ist eine der besten in der Tech-Welt. Es gibt interaktive Tutorials, die perfekt für den Einstieg sind.

- **Herausragende Developer Experince (DX):** Eine der am besten documentierten Technlogien im Ökosystem mit exzelentem Support durch Vercel.

### 3.2. Nachteile

- **Komplexität des Rendering-Modells:** Einsteiger müssen das Konzept der Trennung zwischen Server- und Client-Komponenten(`user client`- Direktive) sowie die **Hidration** verstehen.

- **Schnelle Update-Frequenz:** Die schnelle Evolution (z.B. der radikale wechsel vom `pages-` zum `app-Router`) führt dazu, dass Tutorials schnell veralten.

- **Vercel-Abhängigkeit:** Obwohl Next.js Open Source ist, ist es startk auf das Vercel-Ökosystem optimiert. Das Hosting auf anderen Plattform (AWS, Azure) erfordert oft zusäztlichen Konfigurationsaufwand.

- **Overkill für Kleinstprojekte:** Für statische Visitenkarten ohne dynamische Daten ist Next.js oft ein zu mächtiges Werkzeug (Overkill).

## 4. Anwendungsgebiet

- Blogs und Content-Websites
- Unternehmerswebsites
- **SaaS**-Anwendung (Software-as-a-Service-Anwendunge)
  - Interaktive Dashboard
  - Benutzerdefinierte Benutzeroberflächen

  **Zusammenfassung**

1.  **NextJs Framework** → für FullStack Web Apps
2.  **Build-in:** → File System Based Routing
3.  **Server/Client Rendering** → `"use client"`
4.  Tailwind CSS und Typescript sind teil von Nextjs

## 5. Inhaltsverzeichnis

- 🚀 [Installation & Setup](./docs/01_install.md)
- 📂 [Projektstruktur](./docs/02_projectstruktur.md)
- 🔄 [Das App Router vs Page Router](./docs/app-pages-vs-app-router.md)
- 📝 [Rendering Strategien](./docs/04_rendering_strategie.md)
- 📝 [Cheat sheet](./docs/cheat-sheet.md)

## Referenz

- [Next App Router(kostenloser Kurs)](https://nextjs.org/learn/dashboard-app)
- [Next.js --(App Router, Server Actions)](https://nextjs.org/docs)
- [Install Tailwind CSS with Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs)
- [TypeScript Execute (tsx)](https://tsx.is/)
- [Next.js - Was ist das und warum sollten wir es verwenden?](https://www.elpassion.com/de/blog/nextjs-what-is-it-and-why-should-you-use-it)

- [1. Next.js für Einsteiger #1 – Überblick & erste App](https://www.youtube.com/watch?v=2RpL2jazr9M)
