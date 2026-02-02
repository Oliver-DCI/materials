# Next.js Tag 2: Layouts, Routing und Navigation

Heute verlassen wir die statische Einzelseite. Wir erschaffen eine professionelle Web-Struktur mit mehreren Unterseiten. Du lernst, wie Next.js das Dateisystem nutzt, um Routen zu bauen, und wie wir mit intelligenter Navigation (**Streaming** & **Prefetching**) Apps bauen, die sich "blitzschnell" anfühlen.

**Lernziel**

- **Dateisystem-Routing:** Ordner = URL.
- **`layout.tsx`:** Den globalen Rahmen (`Header` und en `Footer`) bauen, der nicht neu lädt.

- **Navigation:** Warum wir `<Link>` statt `<a>` nutzen (Prefetching & SPA-Feeling).
  - kein Neuladen der Seite

- **Struktur-Tools:** Einführung von **Routengruppen** (`folder`) und privaten Ordnern `_folder`

- **Navigieren** Zwischen den Seiten hin- und hernavigieren

## 1 Die Architektur: APP Router

**Next.js** verwendet ein dateisystembasiertes Routing. Das bedeutet: Deine Ordnerstruktur im Verzeichnis `app/` definiert die Pfade, die deine Nutzer im Browser eingeben.

### 1.1 Dateibasierte Konventionen

Jeder Ordner in `/app` steht für eine **Routensegment**. Damit eine Route erreichbar ist, muss eine spezielle Datei darin liegen:

- `app/page.tsx` ➔ `www.mein-domain.com/` (Startseite), Macht die Route öffentlich zugänglich und enthält den Inhalt.
- `app/layout.tsx`: Definiert das Design für dieses Segment und alle darunterliegenden Unterseiten.

**Beispiele für Pfade:**

- `app/page.tsx` ➔ `www.domain.com/` (Home)
- `app/about/page.tsx` ➔ `domain.com/about`
- `app/contact/page.tsx` ➔ `domain.com/contact`
- `app/login/page.tsx` ➔ `domain.com/login`

## 2. Layouts vs Pages

**Next.js** nutzt ein Schachtelungs-System. Das Root-Layout (`app/layout.tsx`) ist die äußerste Schicht. Jede `page.tsx` wird tiefer im Inneren gerendert.

- **`layout.tsx`(Die Hülle):** Sie bleibt beim Navigieren erhalten. Der Status (z. B. ein Suchbegriff in der Navbar) bleibt bestehen. Layouts werden **nicht** neu gerendert, was massiv Performance spart.

- **`page.tsx:`** Hier liegt der eigentliche Inhalt der Route. Nur dieser Teil wird beim Navigieren ausgetauscht()wenn auf einen Link geklickt wird.

## 3. Navigation: Warum `<Link>` der standard ist

"In Next.js werden Routen standardmäßig serverseitig gerendert. Dies bedeutet oft, dass der Client auf eine Serverantwort warten muss, bevor eine neue Route angezeigt werden kann.....[2]"

- **`Link` (Next.js Standard):** Das ist die eingebaute Komponente von Next.js (`next/link`)
- In Next.js verwenden **wir niemals** das herkommliche `<a>`-Tag für interne Links.
- **`NavLink` (Benutzerdefiniert):** In Frameworks wie React Router gibt es eine fertige NavLink-Komponente. In Next.js existiert diese nicht standardmäßig.
-

### 3.1 die vier Säulen der Next.js Navigation

1. **Code Splitting:** Es wird nur der Code für die Route geladen, die man gerade besucht.
2. **Prefetching (Vorabruf):** Sobald ein `<Link>` im Sichtfeld des Nutzers erscheint, lädt Next.js die Zielseite im Hintergrund schon einmal vor.
3. **Caching:** Einmal geladene Layouts werden im Browser-Speicher behalten.
4. **Partial Rendering:** Beim Wechsel von `/dashboard/settings` zu `/dashboard/analytics` bleibt das Dashboard-Layout stehen – nur die Unterseite tauscht sich aus.

#### 3.1.1 So funktioniert die Navigation

- [Server-Rendering](https://nextjs.org/docs/app/getting-started/linking-and-navigating#server-rendering)
- [Voabruf](https://nextjs.org/docs/app/getting-started/linking-and-navigating#prefetching)
- [Streaming](https://nextjs.org/docs/app/getting-started/linking-and-navigating#streaming)
- [Clientseitige Übergänge](https://nextjs.org/docs/app/getting-started/linking-and-navigating#client-side-transitions)

**Code Bespiel:**

```tsx
import Link from "next/link";

//...
return (
  <nav className="flex gap-4 p-4 bg-slate-900">
    {/* Prefetched when the link is hovered or enters the viewport */}
    {/* Next.js lädt /about im Hintergrund vor! */}
    <Link href="/about" className="hover:text-amber-500 transition">
      Über uns
    </Link>
    <Link href="/contact" className="hover:text-amber-500 transition">
      Kontakt
    </Link>
  </nav>
);
```

### 3.2 `usePathname()` für isActive

`usePathname()` ist ein Client-Hook, der dir den aktuellen Pfad der URL (z. B. `/about`) als String zurückgibt. Man verwendet ihn, um diesen Pfad mit dem `href` eines Links zu vergleichen und so dynamisch eine CSS-Klasse wie `font-bold` oder `text-blue-500` für den **aktiven Zustand** zuzuweisen.

#### 3.2.1 Syntax und Anwendung

const pathname = usePathname();
const isActive = pathname === "/todos";

```tsx
import Link from "next/link";
import { usePathname } from "next/navigation";
const pathname = usePathname();
const isActive = pathname === "/todos";

<Link href="/todos" className={isActive ? "text-blue-500" : "text-white"}>
  Test
</Link>;
```

## 4. Verschachtelte Route erstellen

"Eine verschachtelte Route ist eine Route, die aus mehreren URL-Segmenten besteht. Beispielsweise `/blog/[slug]` besteht die Route aus drei Segmenten:[1]"

- **Ordner** dienen dazu, die Routensegmente zu definieren, die URL-Segmenten zugeordnet sind[1].
- **Dateien** (wie page und layout) werden verwendet, um eine Benutzeroberfläche zu erstellen, die für ein Segment angezeigt wird[1].

![Referenz](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Fdocs%2Flight%2Fblog-post-nested-route.png&w=1920&q=75)

## 5. Struktur der Ordner

### 5.1 Private Ordner (private folders)

In Next.js wird normalerweise jeder Ordner im `app`-Verzeichnis automatisch zu einer URL (Route). Manchmal möchtest du jedoch Ordner innerhalb von app erstellen, die nicht über den Browser aufrufbar sein sollen.

**Das Konzept**

Ein privater Ordner wird erstellt, indem du dem Namen einen Unterstrich voranstellst: `_ordnerName`.

- **Routing-Ausschluss:** Next.js ignoriert diesen Ordner und alle darin enthaltenen Dateien für das Routing.

- **Keine URL:** Eine Datei unter `app/_components/button.tsx` erzeugt keine Website `domain.com/_components/button`.

- **Sicherheit:** Er markiert den Inhalt als "privates Implementierungsdetail".

![Private Ordner](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Fdocs%2Flight%2Fproject-organization-private-folders.png&w=1920&q=75)

### 5.2 Routengruppe (Route Groups)

In Next.js kannst du Ordner nutzen, um deine Dateien zu organisieren, ohne dass diese Ordnernamen in der URL erscheinen. Das erreichst du, indem du den Ordnernamen in Klammern setzt: (name).

**Das Konzept**

Ein Ordner wie `app/(marketing)/about/page.tsx` ist im Browser einfach unter `/about` erreichbar. Das `(marketing)` wird vom Routing-System komplett ignoriert.

Ein Ordner wie `app/(marketing)/about/page.tsx` ist im Browser einfach unter `/about` erreichbar. Das `(marketing)` wird vom Routing-System komplett ignoriert.

1. **Struktur ohne URL-Chaos:**
   Du kannst deine App nach Bereichen sortieren (z. B. `(auth)`, `(admin)`, `(shop)`), ohne dass die Nutzer diese Begriffe in der Adresszeile sehen müssen.
2. **Separate Layouts auf derselben Ebene:**
   Das ist der mächtigste Vorteil. Du kannst verschiedene Layouts für verschiedene Gruppen nutzen:
   - Alle Routen in `(shop)` bekommen einen Warenkorb-Header.
   - Alle Routen in `(admin)` bekommen eine Sidebar.
   - Beides liegt auf der "obersten" Ebene, hat aber völlig unterschiedliche Designs.

## 6. UI-Struktur (Semantisches HTML & Tailwind)

Für eine saubere Landingpage nutzen wir semantische HTML-Tags. Das hilft nicht nur dem SEO (Google), sondern auch Screenreadern (Barrierefreiheit).

- **`<header>`:** Navigation und Logo
- **`<main>`:** Der "Spielplatz" für den Content deiner page.tsx.
- **`<aside>`:** Sidebar für Quick-Links oder Werbung
- **`<section>`:** Gruppierung von logisch zusammengehörigen Inhalten (z. B. "Features").
- **`<footer>`:** Impressum und Copyright.

## 7. Tailwind CSS Layout Cheat-Sheet

Diese Klassen sind essenziell, um die `aside` und `section` Struktur deiner Page flexibel und responsiv zu gestalten.

### 7.1 Flexbox (Für Navigation & Header)

| Klasse            | Beschreibung                                                               |
| ----------------- | -------------------------------------------------------------------------- |
| `flex`            | Aktiviert das Flexbox-Layout.                                              |
| `flex-col`        | Stapelt Elemente vertikal (Standard auf Mobile).                           |
| `flex-row`        | Richtet Elemente horizontal aus (Standard ab Tablet/Desktop).              |
| `justify-between` | Verteilt Elemente mit maximalem Platz dazwischen (Logo links, Nav rechts). |
| `items-center`    | Zentriert Elemente vertikal auf der Querachse.                             |
| `gap-4`           | Erzeugt einen Abstand von 1rem (16px) zwischen den Elementen.              |

### 7.2 Grid (Für das Hauptlayout: Aside & Main)

| Klasse           | Beschreibung                                                    |
| ---------------- | --------------------------------------------------------------- |
| `grid`           | Aktiviert das Grid-Layout.                                      |
| `grid-cols-1`    | Erstellt eine einspaltige Ansicht (Mobile First).               |
| `md:grid-cols-4` | Erstellt 4 Spalten ab einer Breite von 768px (Desktop).         |
| `md:col-span-1`  | Das Element (z.B. `<aside>`) nimmt eine von vier Spalten ein.   |
| `md:col-span-3`  | Das Element (z.B. `<section>`) nimmt drei von vier Spalten ein. |

### 7.3 Container & Spacing

| Klasse         | Beschreibung                                                               |
| -------------- | -------------------------------------------------------------------------- |
| `container`    | Setzt die `max-width` basierend auf dem aktuellen Breakpoint.              |
| `mx-auto`      | Zentriert den Container horizontal.                                        |
| `min-h-screen` | Setzt die Mindesthöhe auf 100% der Viewport-Höhe (wichtig für den Footer). |
| `sticky top-0` | Fixiert das Element (z.B. Header) beim Scrollen am oberen Rand.            |

## Referenz

- [Layouts and Pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages)
- [Verlinkung und Navigation](https://nextjs.org/docs/app/getting-started/linking-and-navigating)

## Aufgabe

- [20260202-netxjs-routing-components](https://classroom.github.com/a/ZXQ7xKFO)
