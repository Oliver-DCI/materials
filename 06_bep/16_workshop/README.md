# Backend mit Next.ss & Bun am Beispiel Todo

## 1. **Warum soll man Next.js lernen?**

### 1.1 React ist "nur" eine UI-Bibliothek

- React ist eine UI-Bibliothek von JS/TS, die sich nur um die Darstellung mit Komponnenten kümmert.
- Um eine komplette App zu bauen, braucht React zusätzliche Tools wie:
  - React Router (Routing)
    - `react-router-dom`
  - Redux/Zustand (State Management)
  - Webpack/Bable (Build-Konfigutation)

### 1.2 Next.js = React + alles, was du brauchst

"Next.js ist ein React-Framework zum Erstellen von Full-Stack-Webanwendungen. React-Komponenten ist für die Erstellung von Benutzeroberflächen und Next.js für zusätzliche Funktionen und Optimierungen.[1](https://nextjs.org/docs)"

- **_Next.js_** ist eine Sammlung von Werkzeugen (Framework), also das ist das ReactFramework für die Webanwendung.
- **_Routing_** ist in Next.js besonders einfach und mächtig, weil die Verzeichnisstruktur entscheidet, welche Seite unter welcher URL angezeigt wird. Du brauchst weder spezielle Routen-Definitionen (wie in React Router), noch eine Config-Datei — der Ordnername = URL-Be standteil.

**Beispiel**
Wie eine Ordnerstruktur aussehen kann:

```bash
src/
├── app/
├── app/                    # Haupt-Routing-Verzeichnisnur (Nur Seiten, Layouts)
│   ├── layout.tsx          # Globales Layout (Navbar + Footer hier einbinden)
│   └── page.tsx            # Startseite
│   ├── about/.
│   │   └── page.tsx        # About-Seite
│   ├── contact/
│   │   └── page.tsx        # Kontak-Seite
```

#### Vorteile

Next.js baut auf React auf – aber bringt viele Funktionen direkt mit, z. B.:

| Feature          | Beschreibung                                          |
| ---------------- | ----------------------------------------------------- |
| Routing          | File-based Routing – kein `react-router` nötig        |
| SSR/SSG/ISR      | Server-Side Rendering, Server rendert und schick HTML |
| API-Routen       | Server-Funktionen direkt im Projekt (Fullstack)       |
| Bildoptimierung  | Integrierte `<Image>` Komponente                      |
| Deployment-Ready | Optimiert für Vercel und andere Plattformen           |

- **SSR**Statt die Inhalte im Browser zu generieren (wie bei reinem React), rendert der Server die Seite vorab und schickt fertiges HTML an den Browser.
  - **SEO-freundlich** Google & Co. können den Inhalt leichter lesen
  - **Schneller** HTML ist sofort da

**Next.js** bietet:  
| Technik | Beschreibung |
| --------------------- | -------------------------------- |
| **CSR (Client-side)** | React rendert alles im Browser |
| **SSR (Server-side)** | Server rendert und schickt HTML |
| **SSG (Static)** | HTML wird einmal beim **Build** generiert |
| **ISR** | Kombination aus SSG & SSR (z. B. alle 10 min aktual.) |

## Das `app` Verzeichnis

"Next.js verwendet Dateisystem-Routing, was bedeutet, dass die Routen in Ihrer Anwendung durch die Strukturierung Ihrer Dateien bestimmt werden"[1](https://nextjs.org/docs)".

### Das Stammlayout. `app/layout.tsx`

Die Datei `app/layout.tsx` ist das Stammlayout für die App und ein minimales Layout konnte so wie der folgender Code ausehen.

```tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

### Homepage `app/page.tsx`

Diese Datei enthält die Home-Seite deiner **`App`**.

```tsx
export default function Page() {
  return <h1>Hello, Next.js!</h1>;
}
```

## Projektstruktur und -Organization

Es gibt verschiedene Ansätze, wie eine Projektstruktur festgelegt werden kann.

- Man kann alles in ein `src`-Ordner anlegen oder
- Man kann auch direkt in ein Projekt **Next.js** installieren.

![Ordnerstruktur](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Fdocs%2Fdark%2Ftop-level-folders.png&w=1920&q=75)

## Unterschied zwischen App Router und dem Page Router

Der Hauptunterschied zwischen dem **App Router** und dem **Page Router** in Next.js ist die Art und Weise, wie sie die Routen verwalten und strukturieren:

### Page Router (klassisch)

- Eignet sich Einfache Webseiten, ältere Projekte, Entwickler mit React-Vorkenntnissen
- **Verzeichnis**: `/pages`
- **Funktionsweise**: Jede Datei innerhalb des `/pages`-Ordners wird automatisch zu einer Route.
- **Vorteile**:
  - Sehr einfach und intuitiv
  - Schneller Einstieg für kleine bis mittlere Projekte
- **Typisches Beispiel**:
  ```python
  /pages
    └── about.js       → Route: /about
    └── contact.tsx    → Route: /contact
  ```

### App Router (modern)

- Eignet sich für Moderne Webanwendungen, skalierbare Projekte, neue Projekte mit **_Next.js 13+_**
- verwendet einen /`app`-Ordner.
- **_Funktionsweise_**

  - Unterstützt Layouts, Nested Routes, Server-Komponenten u. v. m.
  - Jede Route besteht aus einem Verzeichnis mit mindestens einer page.tsx-Datei
  - Struktur wird komponentenbasiert und logisch gegliedert

  Dort arbeitest du mit Layout-Komponenten und hast mehr Kontrolle über die Struktur deiner Anwendung (u.a. verschachtelte Layouts). Es gibt spezielle Dateien wie layout.tsx und page.tsx, die für die Routen- und Layoutdefinition zuständig sind.

- Der App Router ist moderner, flexibler, ordentlicher und empfiehlt sich für neue Projekte, während der Page Router oft in alten Projekten zu finden ist.

---

**_Zusammenfassend_**

- **_Page Router_** ist dateibasiert und einfach, **App Router** nutzt Komponenten und ist viel flexibler. Für neue Projekte ist es empfohlen, direkt den **App Router** zu verwenden.

- Jede `page.tsx` ist eine Seite und durch die Ordnerstruktur wird eine Route vorgegeben, auf der die Seite erreichbar ist. 

  ```tsx
  export default function TodoPage() {
    return <div>Todo - Page</div>;
  }
  ```

---

### Routing in Next.js

- Jeder Ordner im app-Verzeichnis mit einer `app/contact/page.tsx`-Datei wird zu einer Route.
- Dynamische Routen erlauben es dir, Variablen in der URL zu haben **_(/blog/[slug])_**.
  - Um ein dynamisches Segment zu erstellen, setzen Sie den Segmentnamen (Ordnernamen) in eckige Klammern.
- Routengruppen können erstellt werden, indem ein Ordner in Klammern eingeschlossen wird:**_(folderName)_**

### Inhalt der `src/app`

- `layout.tsx`: enthält die Stuktur jeder App.

**Beispiel:**

```tsx
return (
  <html lang="en">
    <body className={`${geistSans.variable} ${geistMono.variable}`}>
      <Navbar />
      <main className="mx-auto">{children}</main>
      <Footer />
    </body>
  </html>
);
```

- `page.tsx`: Das ist die Hauptseie unserer App.

### Project erstellen

![src-Ordner](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Fdocs%2Fdark%2Fproject-organization-src-directory.png&w=1920&q=75)

[Mehr über Projekterstellung](./docs/setup.md)

**Projektdateien Erstellen außerhalb von app**

![Projekt-Verzeichnis](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Fdocs%2Fdark%2Fproject-organization-project-root.png&w=1920&q=75)

## Server- und Clientkomponenten

In **_Next.js 15_** basiert das Rendering auf einem hybriden Komponentenmodell: Du kannst sowohl Server- als auch Client-Komponenten nutzen – je nachdem, wo dein Code ausgeführt werden soll.

- **_Server-Komponenten_** werden auf dem Server gerendert und der HTML-Inhalt wird an den Client gestreamt.

  ```tsx
  "use client";
  ```

- **_Client-Komponenten_** werden im Browser ausgeführt und unterstützen Interaktivität (z. B. Klicks, Formulare, Hooks).
- [Mehr darüber lesen](https://nextjs.org/docs/app/getting-started/server-and-client-components)

## Bildoptimierung

Die <Image>-Komponente in Next.js ist eine erweiterte Alternative zum nativen HTML-Tag <img>. Sie bringt viele Vorteile in Bezug auf Performance, Optimierung und Benutzererfahrung.

- **_Größenoptimierung (Responsive Images)_**

  - Automatische Auswahl der richtigen Bildgröße für jedes Gerät (Smartphone, Tablet, Desktop).
  - Unterstützung moderner Bildformate wie WebP (kleinere Dateigröße, bessere Qualität).
  - Spart Bandbreite und verbessert die Ladezeit.

- **_Visuelle Stabilität (Cumulative Layout Shift vermeiden)_**

  - Verhindert Layout-Verschiebungen beim Laden der Bilder.
  - Platzhalter reservieren den benötigten Platz bereits vor dem Laden → ruhiges Layout.

- **_Lazy Loading_**

  - Bilder werden nur geladen, wenn sie in den sichtbaren Bereich (Viewport) kommen.
  - Reduziert Ladezeit und spart Ressourcen bei großen Seiten.
  - Optional: Verschwommener Platzhalter für weichen Übergang.

- **_Flexibilität mit externen Bildern_**
  - Unterstützung für Remote-Bilder (CDNs, APIs usw.).
  - Next.js kann auch externe Bilder resizen, optimieren und cachen, wenn sie in next.config.js erlaubt sind.

**Verwendung in Komponenten**

```tsx
import Image from "next/image";

<Image
  src="/images/profilbild.jpg"
  alt="Profilbild"
  width={300}
  height={300}
/>;
```

## Referenz

- [React](react.dev)
- [Next.js](next.js.org)
