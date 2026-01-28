## Das `app`-Verzeichnis

**Next.js** verwendet Dateisystem-Routing, was bedeutet, dass die Routen in deiner Anwendung durch die Strukturierung deiner Dateien bestimmt werden.

**Inhalt:** Jeder Ordner im app-Verzeichnis repräsentiert eine URL-Route. Die Datei `page.tsx` ist immer das, was der Nutzer sieht.

![alt text](../assest/ordner-struktur.png)

---

## Wichtige Ordner & Dateien in Next.js (App Router)

### Standardstruktur (ohne `src/`)

| Ordner / Datei           | Beschreibung                                                | Warum wichtig                       |
| ------------------------ | ----------------------------------------------------------- | ----------------------------------- |
| **`/.next`**             | Build- und Cache-Ordner von Next.js (automatisch generiert) | ❌ Niemals bearbeiten               |
| **`/app`**               | Zentrale App-Struktur (Routen, Layouts, Logik)              | ❤️ Herzstück der App                |
| **`/app/page.tsx`**      | Startseite (`/`)                                            | Erste Route                         |
| **`/app/layout.tsx`**    | Globales Layout (Navbar, Footer, `<html>`, `<body>`)        | Wiederverwendbare Struktur          |
| **`/app/globals.css`**   | Globale Styles (Tailwind importiert hier)                   | Einheitliches Styling               |
| **`/app/blog/page.tsx`** | Route `/blog`                                               | Dateibasiertes Routing              |
| **`/public`**            | Statische Dateien (Bilder, Icons, Logos)                    | Direkt über `/image.png` erreichbar |

## 📁 Alternative Struktur mit `src/` (Best Practice)

### Empfohlene Struktur für größere Projekte

```bash
src/
 ├── app/
 │   ├── layout.tsx
 │   ├── page.tsx
 │   ├── globals.css
 │   ├── blog/
 │   │   └── page.tsx
 ├── components/
 │   ├── Navbar.tsx
 │   └── Footer.tsx
 ├── lib/
 │   └── helpers.ts
 ├── types/
 │   └── todo.ts
 └── styles/
```

## Vergleich: Mit oder ohne `src/`?

### Entscheidungshilfe

| Variante          | Wann verwenden                     | Vorteile                     |
| ----------------- | ---------------------------------- | ---------------------------- |
| **Ohne `src/`**   | Kleine Projekte, Demos, Einsteiger | Einfach, übersichtlich       |
| **Mit `src/`** ✅ | Mittelgroße & große Apps           | Saubere Trennung, skalierbar |

---

## Verschachtelte Route erstellen

"Eine verschachtelte Route ist eine Route, die aus mehreren URL-Segmenten besteht. Beispielsweise `/blog/[slug]` besteht die Route aus drei Segmenten:[1]"

- **Ordner** dienen dazu, die Routensegmente zu definieren, die URL-Segmenten zugeordnet sind[1].
- **Dateien** (wie page und layout) werden verwendet, um eine Benutzeroberfläche zu erstellen, die für ein Segment angezeigt wird[1].

![Referenz](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Fdocs%2Flight%2Fblog-post-nested-route.png&w=1920&q=75)

## Private Ordner (private folders)

In Next.js wird normalerweise jeder Ordner im `app`-Verzeichnis automatisch zu einer URL (Route). Manchmal möchtest du jedoch Ordner innerhalb von app erstellen, die nicht über den Browser aufrufbar sein sollen.

**Das Konzept**

Ein privater Ordner wird erstellt, indem du dem Namen einen Unterstrich voranstellst: `_ordnerName`.

- **Routing-Ausschluss:** Next.js ignoriert diesen Ordner und alle darin enthaltenen Dateien für das Routing.

- **Keine URL:** Eine Datei unter `app/_components/button.tsx` erzeugt keine Website `domain.com/_components/button`.

- **Sicherheit:** Er markiert den Inhalt als "privates Implementierungsdetail".

![Private Ordner](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Fdocs%2Flight%2Fproject-organization-private-folders.png&w=1920&q=75)

## Routengruppe (Route Groups)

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

### 🗺️ Next.js Projekt-Landkarte

Diese Tabelle hilft dir, dich im Dateidschungel zurechtzufinden:

| Bereich         | Dateiname / Ordner | Funktion & Bedeutung                                                                                 |
| --------------- | ------------------ | ---------------------------------------------------------------------------------------------------- |
| 📂 **Routing**  | `app/`             | Das Herzstück. Jeder Ordnername (z.B. `/blog`) definiert den Pfad im Browser.                        |
| 🧱 **Struktur** | `layout.tsx`       | **Der Rahmen:** Bleibt beim Navigieren fest stehen. Ideal für Navbar, Footer und Fonts.              |
| 📄 **Inhalt**   | `page.tsx`         | **Die Seite:** Der eigentliche Inhalt, der innerhalb des Layouts angezeigt wird.                     |
| 🧩 **UI-Kit**   | `components/`      | **Bausteine:** Hier leben `Button.tsx` oder `Card.tsx`, damit du sie überall wiederverwenden kannst. |
| ⚙️ **Logik**    | `lib/`             | **Zentrale:** Hier schreibst du deine API-Funktionen (`fetch`) und Hilfsskripte (Utils).             |
| 🎨 **Design**   | `globals.css`      | **Look & Feel:** Deine globale Styling-Zentrale für Tailwind-Direktiven und Basis-Farben.            |
| 🖼️ **Assets**   | `public/`          | **Lagerhaus:** Statische Dateien wie Logos, Bilder und Icons (direkt per URL erreichbar).            |
| 🔒 **Privat**   | `_folder/`         | **Versteckt:** Ordner mit Unterstrich werden vom Routing ignoriert (nur für Code-Organisation).      |
| 📦 **Gruppen**  | `(folder)/`        | **Struktur:** Klammern gruppieren Seiten (z.B. für Layouts), ohne die URL zu verändern.              |
|                 |

### 💡 Profi-Tipp für den Alltag

Wenn du eine neue Seite erstellen willst, ist der Ablauf immer derselbe:

1. Ordner in `app/` erstellen (z.B. `app/profile/`).
2. Eine `page.tsx` darin anlegen.
3. Das Design in `components/` auslagern, falls du es mehrfach brauchst.

## Referenz

1. [Verschachtelte Route erstellen](https://nextjs.org/docs/app/getting-started/layouts-and-pages#creating-a-nested-route)

2. [Projektstruktur und Organisation](https://nextjs.org/docs/app/getting-started/project-structure)

---

<div align="center">
  <a href="../README.md">⬅️ Go home 🏠</a>
</div>

---
