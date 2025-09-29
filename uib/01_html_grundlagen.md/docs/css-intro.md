# CSS (Cascading Style Sheets)

**CSS** ist eine Sprache zur Gestaltung von Webseiten. Das Akronym "CSS" steht für "Cascading Style Sheets". **Cascading** bedeutet, dass der Stil eines Elements von verschiedenen Quellen bestimmt werden kann, wobei der Code, der weiter unten im Dokument steht, Vorrang hat, wenn es zu Konflikten kommt.

## 1. **Verbindung von CSS mit HTML**

Es gibt verschiedene Möglichkeiten, CSS in HTML einzubinden:

### 1.1 Internes Styling (Internal-CSS)

- Die CSS-Regeln können direkt im `<style>`-Tag innerhalb des `<head>`-Bereichs eines HTML-Dokuments eingebettet werden.

**Beispiel**

```html
<html>
  <head>
    <style>
      p {
        color: red;
      }
    </style>
  </head>
</html>
```

### 1.2 Externe Stylessheets (external CSS)

- Die CSS-Regeln werden in einer separaten `.css`-Datei gespeichert und dann mit einem `<link>`-Tag im Tagver `<head>`-Bereich des HTML-Dokumnets verlinkt.

```html
<link rel="stylesheet" href="style.css" />
```

### 1.3 Inline-Styling (Inline CSS)

- Diese CSS-Regel können direkt in einem HTML-Element über das `style`-Attribut angewendet werden:

```html
<p style="color: red;">Text in roter Farbe</p>
```

## 2. Die CSS - Syntax

Die Cascading Style Sheets **(CSS)-Syntax** ist die Grammatik, die festlegt, wie Sie Styling-Regeln schreiben müssen, damit der Browser sie verstehen und auf die HTML-Elemente anwenden kann.

**Anatomie einer Deklaration**

![selectoren](../assets/selector.gif)

---

### 2.1 Grundaufbau einer CSS-Regel

Eine vollständige CSS-Regel, auch **Regelsatz** genannt, besteht immer aus zwei Hauptteilen:

- **Der Selektor**
- **Der Deklarationsblock**

1. **Selektoren** werden verwendet, um festzulegen, auf welche HTML-Elemente die Regeln angewendet werden sollen. Zum Beispiel `body { ... }` oder `p { ... }`.

2. **Der Deklarationsblock** liegt in geschweiften Klammern `({ })` und enthält eine oder mehrere Deklarationen, die durch Semikolons getrennt sind.
   ede einzelne Deklaration innerhalb des Blocks besteht aus einem Eigenschaftsnamen und einem Wert, die durch einen Doppelpunkt getrennt sind.

```css
selector {
  eigenschaft: Wert;
  eigenschaft: Wert;
}
```

#### 2.2 Grundlegende Selektoren: Element-, Klassen- und ID-Selektoren

Selektoren bestimmen, welche HTML-Elemente gestylt werden sollen.

1. **Elementselektoren (Typ-Selektoren)**
   Wählt alle Elemente eines bestimmten HTML-Tag-Typs aus. Sie haben die niedrigste Spezifität **(Wertigkeit: 1)**.

   ```css
   p {
     color: green; /* Alle Absätze werden grün */
     line-height: 1.5;
   }
   ```

2. **ID-Selektoren** werden verwendet, um ein einzelnes HTML-Element anhand seiner `id`-Attribut auszuwählen, zum Beispiel:

```css
#oneText {
  font-weight: bold;
  border-left: 5px solid red;
}
```

3. **Klassen-Selektoren** werden verwendet, um mehrere Elemente auszuwählen, die denselben Klassennamen haben, zum Beispiel:

```css
.anyText {
  font-weight: bold;
  border-left: 5px solid red;
}
```

**Vollständiges Syntax-Beispiel**

Das folgende Beispiel fasst alle Teile der CSS-Syntax zusammen:

```css
.header {
  background-color: gray; /* Setzt die Hintergrundfarbe */
  color: white; /* Setzt die Textfarbe */
  padding: 15px; /* Setzt den Innenabstand */
}
```

### 2.3 Spezifität in CSS

Die **Spezifität** von CSS-Selektoren bestimmt, welcher Stil Vorrang hat, wenn **mehrere** Regeln auf dasselbe Element angewendet werden. Man kann sie als ein Punktesystem betrachtet werden, be dem der SElektor mit der **höheren Punkzahl** gewinnt.

**Die Rangfolge der Spezifität wird typischerweise in vier Kategorien (A-B-C-D) unterteilt:**

| Kategorie | Selektor-Typ       | Beispiel               | Wertigkeit (Punkte) | Anmerkung zur Spezifität                                 |
| --------- | ------------------ | ---------------------- | ------------------- | -------------------------------------------------------- |
| A         | Inline-Styles      | `<p style="...">`      | **1000**            | Höchste Priorität! Bricht die Vererbung aus Stylesheets. |
| B         | ID-Selektoren      | `#haupt-navigation`    | **100**             | Hochspezifisch, sollte sparsam verwendet werden.         |
| C         | Klassen-Selektoren | `.produkt-karte`       | **10**              | Der wichtigste Selektor für flexibles Styling.           |
| C         | Attribute          | `[type="text"]`        | **10**              | Zählt ebenso wie eine Klasse.                            |
| C         | Pseudoklassen      | `:hover`, `:nth-child` | **10**              | Zählt ebenso wie eine Klasse.                            |
| D         | Elemente (Tags)    | `h2`, `p`, `div`       | **1**               | Niedrigste Wertigkeit.                                   |
| D         | Pseudoelemente     | `::before`, `::after`  | **1**               | Zählt ebenso wie ein Element-Tag.                        |

---

### 2.4 Variablen in CSS (CSS Custom Properties)

CSS Custom Properties, oft einfach als **CSS-Variablen** bezeichnet, ermöglichen es Ihnen, Werte (wie Farben, Schriftgrößen oder Abstände) zu speichern und diese Werte an verschiedenen Stellen in Ihrem Stylesheet wiederzuverwenden. Dies macht den Code konsistenter und einfacher wartbar.

- **Definition:** Variablen werden immer mit einem doppelten Bindestrich **`(--)`** eingeleitet.

- **Abruf:** Variablen werden mit der Funktion **`var()`** abgerufen.

- **Best Practice:** Variablen werden oft im **:`root`-Selektor** definiert. **`:root`** repräsentiert das höchste Element im Dokument (das **<html>**-Tag) und stellt sicher, dass die Variable global im gesamten Dokument verfügbar ist.

**Beispiel: Definieren und Verwenden**.

```css
/* Definieren von Variablen */
:root {
  --hauptfarbe: #2a68c0;
  --schriftgroesse-basis: 16px;
}

/* Verwenden von Variablen */
body {
  background: var(--color);
}

.button {
  background: var(--color);
}
```

### 3. Fortgeschrittene CSS-Selektoren und Kombinatoren

Dieses Kapitel vertieft die Auswahl von Elementen, indem es nicht nur den Elementnamen, sondern auch deren **Beziehung** zueinander im HTML-Dokument und deren **Zustand** berücksichtigt.Wählt ein Element aus, das unmittelbar nach einem anderen Element kommt.

#### 3.1 Kombinatoren (Beziehungsselektoren)

1. **Nachkommen- kombinatoren ( `ul li`)**

   ```css
   ul li {
     list-style-type: square; /* Macht alle Listeneinträge quadratisch */
   }
   ```

2. **Kinder-Kombinator (`>`)**

   ```css
   ul > li {
     font-weight: bold; /* Macht nur die direkt verschachtelten li fett */
   }
   ```

3. **Angrenzender Geschwister-Kombinator `(+)`**

   ```css
   h2 + p {
     margin-top: 0; /* Entfernt den oberen Rand des ersten Absatzes nach einer H2 */
   }
   ```

4. **Allgemeiner Geschwister-Kombinator (`~`)**

   ```css
   /* Beispiel */
   p ~ span {
     font-style: italic; /* Macht nachfolgende Spans kursiv */
   }
   ```

#### 3.2 Pseudoklassen und Pseudoelemente

1. **Pseudoklassen (`:`)**

   ```css
   a: hover {
     color: blue;
   } /* Wählt das Element, wenn der Benutzer mit der Maus darüberfährt. */
   ```

2. **Pseudoelemente (`::`)**

   ```css
   p::first-line {
     font-weight: bolt;
   } /* Wählt die erste formatierte Zeile eines Block-Elements aus. */
   ```

#### 3.3 Gruppierungsselectoren

1. **Pseudoklassen (`:`)**

   ```css
   div,
   span {
     color: blue;
     padding: 5px;
   } /* Entspricht sowohl <div> als auch <span> Elementen */
   ```

---

#### **Übersicht: Fortgeschrittene CSS-Selektoren & Kombinatoren**

| Kategorie                               | Syntax / Typ           | Beispiel           | Beschreibung                                                                | CSS-Beispiel                                        |
| --------------------------------------- | ---------------------- | ------------------ | --------------------------------------------------------------------------- | --------------------------------------------------- |
| **Kombinator** (Nachkommen)             | `A B`                  | `ul li`            | Wählt **alle** `<li>` innerhalb eines `<ul>` (egal wie tief verschachtelt). | `css\nul li { list-style-type: square; }`           |
| **Kombinator** (Kind)                   | `A > B`                | `ul > li`          | Wählt nur `<li>`, die **direkte Kinder** eines `<ul>` sind.                 | `css\nul > li { font-weight: bold; }`               |
| **Kombinator** (adjazentes Geschwister) | `A + B`                | `h2 + p`           | Wählt das **erste** `<p>` direkt nach einem `<h2>`.                         | `css\nh2 + p { margin-top: 0; }`                    |
| **Kombinator** (allgemeine Geschwister) | `A ~ B`                | `p ~ span`         | Wählt **alle** `<span>` nach einem `<p>` (gleicher Parent).                 | `css\np ~ span { font-style: italic; }`             |
| **Pseudoklasse** (Interaktion)          | `:hover`               | `a:hover`          | Element beim Hover (Maus darüber).                                          | `css\na:hover { color: red; }`                      |
| **Pseudoklasse** (Zustand)              | `:visited`             | `a:visited`        | Wählt bereits besuchte Links.                                               | `css\na:visited { color: purple; }`                 |
| **Pseudoklasse** (Strukturell)          | `:first-child`         | `li:first-child`   | Wählt das erste Kind-Element in seiner Elterngruppe.                        | `css\nli:first-child { font-weight: bold; }`        |
| **Pseudoelement** (Inhalt)              | `::before` / `::after` | `p::before`        | Fügt generierten Inhalt vor/nach ein.                                       | `css\np::before { content: "Hinweis: "; }`          |
| **Pseudoelement** (Textbereich)         | `::first-line`         | `p::first-line`    | Formatiert nur die **erste Zeile**.                                         | `css\np::first-line { text-transform: uppercase; }` |
| **Gruppierung**                         | `A, B`                 | `h1, h2, .sidebar` | Wendet dieselben Regeln auf mehrere Selektoren an.                          | `css\nh1, h2, .sidebar { color: blue; }`            |

---

## Referenz

- [CSS selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Selectors)

- [Selfthtml.org](https://wiki.selfhtml.org/wiki/CSS/Tutorials/Boxmodell)
- [Selfthtml.org](https://wiki.selfhtml.org/wiki/CSS/Tutorials/Boxmodell)

[🔙](../README.md)
