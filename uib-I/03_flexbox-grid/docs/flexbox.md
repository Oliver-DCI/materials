# CSS Layout: Flexbox

**CSS Flexbox** (Flexible Box Layout) ist ein Layoutmodell/layoutmethode, das eine effiziente Möglichkeit bietet, Platz zwischen Elementen in einem Container zu verteilen, selbst wenn ihre Größe unbekannt oder dynamisch ist.  
Es ermöglicht die Anordnung von Flex-Items in flexiblen Reihen oder Spalten, bietet einfache Methoden zur Zentrierung, zur gleichmäßigen Verteilung von Platz und zur Kontrolle der Reihenfolge der Elemente.

**Aktivierung des Flexbox-Layout**

```css
.container {
  display: flex;
}
```

![alt text](../assets/flex-container.png)

**Merkmale**

- Layouterstellen: `Flexible Layouts`
- Flex-Elemente: `ausrichten`
- verteilung von Platz: `Platzverteilung`
- Layout anpassen: `responsive Design`

**Achsen**

- main axis | cross axis
- main Size | cross size
- main start | main end
- cross start | cross end

<div>
<img src="../assets/flexbox.png" alt="flexbox" width="40%"> 
<img src="../assets/main-axis.png" alt="main-axis" width="40%">
</div>

## Flexausrichten: Spalten oder Zeilen

**Die Eigenschaft-`Flex-direction`** ordnet den Ihnal eines Containers in horizontalen Reihen (`rows`/ Zeilen) oder vertikalen Spalten (`column`/Spalten) an.

**Syntax**: `flex-direction`: `row | column| row-reverse | column-reverse`

```css
display: flex;
flex-direction: row; /* default value */
```

<img src="../assets/flex-direction.png" alt="flex-direction" width="40%">

**Die Eigenschaft-`Flex-wrap`** ermöglicht das Umbruchverhalten der Flex-Elementen auf mehrere Zeilen, wenn der Container überfüllt ist oder das Layout zerstört ist.

**Syntax**: `flex-wrap: nowrap |wrap| wrap-reverse`

```css
display: flex;
flex-direction: nowrap;
```

<img src="../assets/flex-wrap.png" alt="flex-wrap" width="25%">

**Shorthand** `Flex-flow`

Die Attributten `flex-direction: row ` und `flex-wrap: nowrap` kann man in eine Zeile schreiben, nämlich:

**Syntax**: `flex-flow`: `row nowrap`

```css
display: flex;
flex-direction: column;
flex-warp: wrap;
/* shorthand */
flex-flow: column wrap;
```

## Anordnung von Items

### Anordung in der Hauptachse ( main axis/ x-Achse ) `justify-content: `

Mit `justify-content` kann man also steuern, ob die Elemente am Anfang, am Ende, in der Mitte oder mit gleichmäßigem Abstand verteilt werden sollen.
Dies ist besonders nützlich, wenn man Navigationen, Button-Gruppen oder andere horizontale Layouts flexibel und gleichmäßig anordnen möchte.

Hier ist die gewünschte Übersicht als Tabelle zu den möglichen Werten von **`justify-content`** entlang der Hauptachse (x-Achse):

---

| Wert            | Beschreibung                                                                                        |
| --------------- | --------------------------------------------------------------------------------------------------- |
| `flex-start`    | Positioniert die Flex-Elemente am **Anfang** der Hauptachse.                                        |
| `flex-end`      | Positioniert die Flex-Elemente am **Ende** der Hauptachse.                                          |
| `center`        | Zentriert die Flex-Elemente entlang der Hauptachse.                                                 |
| `space-between` | Elemente sind gleichmäßig verteilt. Erstes Element am Anfang, letztes am Ende.                      |
| `space-around`  | Elemente haben **gleichen Außenabstand**, d. h. halb so viel Abstand zu den Rändern wie zueinander. |
| `space-evenly`  | Elemente und Ränder haben **gleichen Abstand** – alles ist gleichmäßig verteilt.                    |

---

### Anordung in der Querachse (cross axis) `align-items:`

In Flexbox steuert die Eigenschaft **`align-items`**, wie die Flex-Elemente entlang der **Querachse (cross axis)** angeordnet werden.
Die Querachse verläuft standardmäßig **vertikal (y-Achse)**, wenn die Hauptachse horizontal (x-Achse) eingestellt ist.

---

### Übersicht: `align-items`

| Wert                                  | Beschreibung                                                              |
| ------------------------------------- | ------------------------------------------------------------------------- |
| `flex-start` / `start` / `self-start` | Positioniert die Flex-Elemente am **Anfang der Querachse** (oben).        |
| `flex-end` / `end` / `self-end`       | Positioniert die Flex-Elemente am **Ende der Querachse** (unten).         |
| `center`                              | Zentriert die Flex-Elemente entlang der Querachse.                        |
| `stretch`                             | Dehnt die Flex-Elemente, sodass sie den gesamten verfügbaren Raum füllen. |
| `baseline`                            | Richtet die Flex-Elemente entlang der **Text-Basislinien** aus.           |

**Grafische Darstellung**

<div>
<img src="../assets/flex-justify-content.png" alt="justify-content" width="28%"> 
<img src="../assets/flex-align-items.png" alt="align-items" width="35%"> 
</div>

Hier habe ich deinen Text verbessert, sprachlich korrigiert und durch eine einfache Struktur mit **klaren Erklärungen** und **Tabellen** ergänzt. Ich habe die Motivation („warum es wichtig ist“) eingebaut, sodass es leicht zu verstehen bleibt.

## Anordnung von Zeilen

### Inhalt ausrichten: `align-content`

Die Eigenschaft **`align-content`** wird nur wirksam, wenn **`flex-wrap: wrap;`** verwendet wird und dadurch mehrere Zeilen entstehen.
Sie bestimmt die **vertikale Verteilung der gesamten Zeilen** innerhalb des Flex-Containers (also entlang der Querachse).

Das ist nützlich, wenn du mit vielen Elementen arbeitest, die nicht alle in eine einzige Reihe passen, z. B. bei **Karten-Layouts oder Bildergalerien**.

---

### Übersicht: `align-content`

| Wert            | Beschreibung                                                                |
| --------------- | --------------------------------------------------------------------------- |
| `flex-start`    | Alle Zeilen werden am **oberen Rand** des Containers ausgerichtet.          |
| `flex-end`      | Alle Zeilen werden am **unteren Rand** des Containers ausgerichtet.         |
| `center`        | Alle Zeilen werden in der **Mitte** des Containers platziert.               |
| `space-between` | Zeilen werden mit gleichmäßigem Abstand verteilt. Erste oben, letzte unten. |
| `space-around`  | Zeilen erhalten gleichmäßigen Abstand mit zusätzlichem Platz am Rand.       |
| `space-evenly`  | Zeilen und Ränder haben **exakt den gleichen Abstand**.                     |
| `stretch`       | Zeilen werden gedehnt, um den Container gleichmäßig zu füllen.              |

---

## Flex-Items

**Flex-Items** sind die direkten Kinder eines Flex-Containers.
Dazu gehören:

- direkte HTML-Kindelemente,
- Pseudoelemente (`::before`, `::after`),
- auch Textknoten.

---

### Wachsen und Schrumpfen

Flex-Elemente sind besonders flexibel, weil sie **Platz anpassen** können:

- Sie können **wachsen** (`flex-grow`), wenn mehr Platz verfügbar ist.
- Sie können **schrumpfen** (`flex-shrink`), wenn der Container kleiner wird.
- Margins und Paddings bleiben dabei unverändert – sie passen sich nicht automatisch an.

---

### Eigenschaft: `flex-grow`

Die Eigenschaft **`flex-grow`** bestimmt, **wie stark ein Element wächst**, wenn freier Platz im Container vorhanden ist.

- Nur positive Werte (meist **0 bis 10**) sind erlaubt.
- Der Wert ist ein **Faktor**:

  - `0` → das Element wächst nicht.
  - `1` → das Element wächst gleichmäßig mit den anderen Items.
  - `2` oder höher → das Element wächst **doppelt so stark** wie ein Item mit `1`.

---

### Übersicht: `flex-grow`

| Wert            | Bedeutung                                                                |
| --------------- | ------------------------------------------------------------------------ |
| `0`             | Standardwert – das Element wächst nicht über seine Ausgangsgröße hinaus. |
| `1`             | Alle Elemente teilen den **freien Platz gleichmäßig**.                   |
| `2`             | Dieses Element wächst **doppelt so stark** wie ein Element mit `1`.      |
| `>2` (z. B. 10) | Das Element erhält anteilig mehr Platz als andere.                       |

**:**
Mit `flex-grow` kannst du **faire Aufteilungen** oder gezielte **Gewichtungen** steuern.
Beispiel: Ein Navigationspunkt soll breiter sein als die anderen → gib ihm einen höheren Wert.

Möchtest du, dass ich für **`flex-shrink`** eine ähnliche Übersicht mit Tabelle und Erklärung erstelle, damit das Bild vollständig wird?

![alt text](../assets/flex-grow.png)

```css
flex-grow: 0; /* defualt value */
```

In diesem Beispiel nehmen alle Elemente den verfügbaren Platz gleichmäßig ein, da alle `flex-grow: 1` haben.

**_Beispiel 1: Gleiche Wachstumsrate_**

```css
.flex-container {
  display: flex;
}
.flex-item {
  border: 1px solid green;
  padding: 2rem;
  flex-grow: 1;
}
```

### Eigenschaft-`shrink`

## Eigenschaft: `flex-shrink`

Die CSS-Eigenschaft **`flex-shrink`** bestimmt, **wie stark ein Flex-Item schrumpfen darf**, wenn der Platz im Container **nicht ausreicht**.
Das bedeutet: Wenn der Container kleiner ist als die Summe der Flex-Items, wird `flex-shrink` genutzt, um den Platz fair oder gezielt zu verteilen.

---

### Übersicht: `flex-shrink`

| Wert         | Bedeutung                                                                        |
| ------------ | -------------------------------------------------------------------------------- |
| `0`          | Das Element **schrumpft nicht**, auch wenn der Platz knapp wird.                 |
| `1`          | Standardwert – alle Elemente schrumpfen gleichmäßig.                             |
| `2`          | Dieses Element schrumpft **doppelt so stark** wie ein Element mit `1`.           |
| >2 (z. B. 5) | Das Element schrumpft **noch stärker** und gibt mehr Platz für die anderen frei. |

---

<div>
<img src="../assets/flex-shrink.png" alt="flex-shrink" width="40%"> 
</div>

```css
flex-shrink: 1; /* defualt value */
```

### Eigenschaft-`flex-basis`(main-size-initial)

Die CSS `flex-basis`-Eigenschaft bestimmt die anfängliche Hauptgröße eines flexiblen Elements, bevor der verfügbare Platz im Container verteilt wird. Sie legt fest, wie groß ein Element sein soll, bevor es durch `flex-grow` oder `flex-shrink` beeinflusst wird.

- Sie kann verschieden Werte annehmen, wie: `em`, `%`, `auto`und `px`
  **_Beispiel: 1_**  
  In diesem Beispiel wird jedes flex-Element zunächst eine Breite von `100px` haben, bevor die flexiblen Wachstums- und Schrumpfungseigenschaften angewendet werden.

```css
.flex-container {
  display: flex;
}
.flex-item {
  border: 1px solid green;
  flex-basis: 100px;
}
```

**_Beispiel: 2_**

```css
.flex-container {
  display: flex;
  flex-direction: column;
}
.flex-item {
  border: 1px solid green;
  flex-basis: 100px;
  width: 200px;
}
```

- Jedes `.flex-item` erhält durch `flex-basis: 100px `eine anfängliche Hauptgröße von 100 Pixeln in der vertikalen Richtung (da die Hauptachse jetzt vertikal ist).
- Die `width: 100px`-Eigenschaft setzt die Breite jedes `.flex-item` auf 100 Pixel.

### Shorthand `flex`

Diese Shorthand bietet die Möglichkeit in einer einzigen Deklaration, mehrere Flexbox-Eigenschaften zu schreiben.

- `flex`: `flex-grow | flex-shrink | flex-basis `
  - initial(0 1 auto)
  - auto (1 1 auto)
  - none (0 0 auto)
  - n (n 0 0)
-

```css
.flex-container {
  display: flex;
}
.flex-item {
  border: 1px solid green;
  /* flex-grow | flex-shrink | flex-basis */
  flex: 1 1 0;
}
```

## Umorden von Kindern

### Eigenschaft-`align-self`: value

Die CSS `align-self`-Eigenschaft bestimmt die Anordung ein einziges Element eines Containers.  
![alt text](../assets/align-self.png)

**_Beispiel_**

```css
.flex-container {
  display: flex;
}
.flex-container .flex-item:nth-child(3) {
  border: 1px solid green;
  align-self: flex-start;
}
```

### Eigenschaft-`order`: value

Die CSS`order`-Eigenschaft wird in flexiblen Layouts verwendet, um die Reihenfolge von Flex-Elementen innerhalb eines Flex-Containers zu steuern. Standardmäßig werden die Flex-Elemente in der Reihenfolge des HTML-Codes angezeigt, aber mit der order-Eigenschaft kann diese Reihenfolge geändert werden.

- Sie nimmt als Wert ganze Zahlen -n,...o, ..., n.
- Flex-Elemente werden nach ihrem order-Wert in aufsteigender Reihenfolge angeordnet.
- Elemente mit dem gleichen order-Wert erscheinen in der Reihenfolge, in der sie im HTML-Code stehen.

**_Beispiel_**

Angenommen, mein `flex-container `hat 5 Kinder:

```css
.flex-container {
  display: flex;
  flex-wrap: wrap;
  height: 300px;
}
.flex-item {
  border: 1px solid green;
  background: hotpink;
  height: 100px;
  width: 100px;
}
.flex-item:nth-child(2) {
  order: -1;
}
```

Das flex-Item-2 wird an der ersten Position angeordnet, denn die andere Flex-Elemente haben den Wert `0
`

## Abstand zwischen Flex-Elemente `gap`

Die gapEigenschaft steuert explizit den Abstand zwischen Flex-Elementen. Dieser Abstand wird nur zwischen Elementen angewendet , nicht an den Außenkanten.

- **Syntax:** `gap: row` | `gap: row colum`| `row-gap: value`| `column-gap:value`

```css
.parent{
  display:flex;
  ...
  gap: 5px 10px; /* row-gap column-gap */
}
```

## Referenz

- [flexbox-aligning with auto margins](https://dev.to/samanthaming/flexbox-aligning-with-auto-margins-4gfh)
- [flexbox tutorial](https://marina-ferreira.github.io/tutorials/css/flexbox/)
- [flexbox tutorial css-tricks](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- [flexbox cheatsheet](https://yoksel.github.io/flex-cheatsheet/#section-align-content)
- [interaktiver flexbox playground](https://codepen.io/enxaneta/full/adLPwv)
- [freecodecamp flexbox mit animierten gifs](https://www.freecodecamp.org/news/an-animated-guide-to-flexbox-d280cf6afc35/)
- [shorthand for flex-grow, flex-shrink and flex-basis](https://css-tricks.com/almanac/properties/f/flex/)
- [CSS Flexbox](https://dev.to/themodernweb/display-flex-complete-guide-on-css-flex-box-2021-5bi2)
- [mdn use cases of flexbox](https://dev.to/themodernweb/display-flex-complete-guide-on-css-flex-box-2021-5bi2)

**CSS Game**

- [CSS flexbox froggy](https://flexboxfroggy.com/) ein Lernspiel zum Erlernen und besseren Verständnis der Grundlagen von Flexbox

[🔙](../README.md)
