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

Dort arbeitest du mit Layout-Komponenten und hast mehr Kontrolle über die Struktur deiner Anwendung (u.a. verschachtelte Layouts). Es gibt spezielle Dateien wie

### Verschalteltes Routing

Next.js verwendet Dateisystem-Routing, wobei Ordner zur Erstellung verschachtelter Routen genutzt werden. Jeder Ordner repräsentiert ein Routensegment , das einem URL-Segment zugeordnet ist.

![alt text](../assest//nested_routen-2.png)

---

`about.tsx` Du kanst mithilfe von Dateien separate Benutzeroberflächen für jede Route erstellen `page.tsx`.

- `page.tsx` ist eine spezielle Next.js-Datei, die eine React-Komponente exportiert und für den Zugriff auf die Route erforderlich ist. In deiner Anwendung gibt es bereits eine Seitendatei:
  - `/app/page.tsx`- dies ist die **Startseite**, die mit der Route verknüpft ist `/.`
  - `/app/about/page.tsx` ist mit dem `/about` verknüpft.

---

<div align="center">
  <a href="../README.md">⬅️ Go home 🏠</a>
</div>

---
