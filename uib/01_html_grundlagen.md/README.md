# UIB Tag-1

**Das sind unsere Ziele für heute**

- **HTML:** Grundstruktur, Semantisches HTML (z.B. `<header>`, `<main>`), Block vs. Inline.
- **CSS:** Einbindung, Syntax, die wichtigsten Selektoren (`.class`, `#id`).
- **Das Box Model** (content padding, border, margin)

## 1. HTML-Grundstruktur

**HTML** steht für **Hypertext Markup Language** und ist eine textbasierte Auszeichnungssprache zur Strukturierung von Webseiten. Mit HTML werden _Inhalte_ wie _Bilder_, _Texte_ oder _Tabellen_ strukturiert.

**HTML ist das Skelett und die Sprache jedes Browsers**. Egal, ob sie später mit React, Angular oder einem CMS arbeiten – die zugrundeliegende Struktur ist _immer_**HTML**.

### 1.1 Warum HTML lernen?

- **Ohne Struktur gibt es kein Styling**. CSS und JavaScript funktionieren nur, wenn die HTML-Elemente korrekt und logisch platziert sind (**Bauplan eines Hauses**).

- **Barrierefreiheit (Accessibility)**. Korrektes HTML ist nicht nur für Menschen, sondern auch für Maschinen (Screenreader, Suchmaschinen) lesbar. Semantik ist der Schlüssel zur Inklusion.

👉 [Mehr darüber lesen](./docs/html-intro.md)

## 2. 🎨 Warum CSS lernen?

**HTML ist das Skelett. CSS ist die Seele, die ihm Leben, Ästhetik und Funktionalität verleiht.**

Du müsst CSS (**Cascading Style Sheets**) lernen, weil es das Werkzeug ist, das Inhalte für den Nutzer lesbar, visuell ansprechend und auf jedem Gerät zugänglich macht. Ohne CSS bleibt Ihre Webseite ein unformatiertes Textdokument.

### 2.1 Verbindung von CSS mit HTML

Der Hauptgrund für das Erlernen von CSS liegt in der Trennung von Inhalt und Gestaltung.

- **Effizienz:** Wenn Sie tausend Seiten haben, müssen Sie die Farbe nur an einer Stelle (im externen CSS) ändern, anstatt tausend HTML-Dateien anzufassen.

- **Barrierefreiheit:** Screenreader und Suchmaschinen können den Inhalt leichter erfassen, wenn er nicht durch Styling-Code (Inline-Styles) verschmutzt wird.

| Technologie | Rolle                                 | Vorteil                                              |
| ----------- | ------------------------------------- | ---------------------------------------------------- |
| **HTML**    | **Inhalt& Struktur** (_Das was_)      | Definiert die **Bedeutung** (Semantik) der Elemente. |
| **CSS**     | **Design & Präsentation** (_Das wie_) | Steuert das Aussehen, ohne den Inhalt zu verändern.  |

### 2.2 Die CSS-Syntax

Das Verständnis der **CSS-Syntax** ist notwendig, um dem Browser präzise Anweisungen geben zu können.

Die Syntax besteht aus **Selektoren** _(Wer soll gestylt werden?)_ und Deklarationen _(Wie soll es gestylt werden?)_.

### 2.3 CSS-Selektoren und Kombinatoren

Einfache Element-Selektoren reichen oft nicht aus. Fortgeschrittene Selektoren ermöglichen es Ihnen, **effizient**, **flexibel** und **wartbar** zu stylen.

- Präzise Auswahl
- Kombinatoren
- PseudoKlassen

👉 [Mehr darüber lessen](./docs/css-intro.md)

## 3. Das CSS Box Model und der Elementfluss

**KERN-AUSSAGE:** In CSS ist ALLES eine rechteckige Box.

HTML liefert die Boxen; CSS formt sie. Die Größe einer Box wird durch ihren Inhalt und das Box Model bestimmt.

### 3.1 Elementtypen: der Flow

Bevor wir die Boxen gestalten, müssen wir wissen, wie sie sich verhalten.

- `display: block{...}`, Beginnt immer mit einer neuen Zeile

- `display: inline{...}`Fließt im Textfluß direkt neben den anderen Elementen.

**Beispiele**

- **Block:** `<div>`, `<h1>`, `<p>`, `<header>`
- **Inline:** `<strong>`, `<a>`, `<span>`

### 3.2 Das Box Model: Anatomie einer Box

![Das Box Modell](./assets/box-modell.png)

**Dies ist der Hauptfokus:**

Visualisiere die Box von innen nach außen.

| Englisch | Deutsch                |
| -------- | ---------------------- |
| content  | Inhalt, Inhaltsbereich |
| width    | Breite, Inhaltsbreite  |
| height   | Höhe, Inhaltshöhe      |
| padding  | Innenabstand           |
| border   | Rahmen, Rahmenlinie    |
| margin   | Außenabstand, Rand     |

👉 [Mehr darüber lesen](./docs/box-modell.md)

## Referenz

- [Was ist HTML](https://www.ionos.de/digitalguide/websites/web-entwicklung/was-ist-html/)
- [What Is Semantic HTML?](https://www.semrush.com/blog/semantic-html5-guide/)
- [Web Content Accessibility Guidelines](https://www.w3.org/TR/WCAG22/)
- [CSS Selector Specificity](https://polypane.app/css-specificity-calculator/)
