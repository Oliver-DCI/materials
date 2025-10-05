# CSS Grid

Das CSS Grid-Layout ist der neueste Layoutmodell aus CSS3. Es handelt sich um ein Raster von gedachten Linien(in Wirklichkeit sind sie jedoch unsichtbar), das für das Layout von Webseiten in Zeilen und Spalten verwendet wird. Die Elemente lassen sich unabhängig vom Quellcode anordnen und können auch über mehrere Spalten und Zeilen reichen.

<img src="../assets/grid-bsp.png" alt="grid-bsp" width="35%">

**Ein Grid besteht aus Zeilen und Spalten**

`CSS Grids` arbeiten mit `Elternelement`, in dem das Raster definiert wird und mit darin enthaltenen `Kind-Elementen`, die im Raster positioniert werden.

1. Dem Elternelement(`container`) wird mit Hilfe der Angabe `display: grid;` mitgeteilt, dass unter CSS Grids gesetzt wurde.
   - Wir aktivieren den Rasterlayoutmodus mit der `display` Eigenschaft:
   - Standardmäßig erstellt CSS Grid ein einspaltiges Layout.

```css
.container {
  display: grid;
}
```

<img src="../assets/display-grid.png" alt="display-grid-" width="40%">

2. Mit Hilfe der Eigenschaft `grid-template-columns:`(Vertikal /Spalten) und `grid-template-rows`: (Horizontal / Reihen) werden Rasterlinien gezeichnet.

**Syntax:** `grid-template-columns|rows`:`px | %  | rem | fr`; (`fr` steht für "Fraction Unit" )

**_Bsp.:_**

```css
.container {
  display: grid;
  grid-template-rows: 200px 1fr 100px; /* Reihen */
  grid-template-columns: 25% 25% 25% 25%; /* Spalten */
}
```

**_Beschreibung_**
Das `.container`-Element wird in ein Raster mit vier gleich Spalten und drei Reihen unterteilt.

- `grid-template-columns: 25% 25% 25% 25%;`: erstellt vier Spalten, jede mit einer Breite von 25% der Breite des Containers.
- `grid-template-rows: 200px 1fr 100px;`: erstellt drei Reihen:
  - Die erste Reihe ist 200 Pixel hoch.
  - Die zweite Reihe nimmt den restlichen verfügbaren Platz ein `1fr`, also einen Anteil des verbleibenden Platzes.
  - Die dritte Reihe ist 100 Pixel hoch .

<img src="../assets/grid-gitter.png" alt="grid" width="35%">

**Repeat:**  
`repeat`-Funktion wird verwendet, um die Anzahl der Wiederholenden Werte zu erfassen.

```css
.container {
  display: grid;
  grid-template-rows: repeat(2, 1fr);
}
```

## CSS Grid:`grid-auto-rows`, `grid-auto-columns`

Die `grid-auto-rows`, `grid-auto-columns`- Eigenschaften betreffen nur Zeilen bzw. Spalten, deren Größe nicht Implizit festgelegt sind.

**Syntax:** `grid-auto-rows`: `auto|max-content|min-content|px (positive Länge)`;

**Syntax:** `grid-auto-columns`: `auto|max-content|min-content|px (positive Länge)`;

- `max-content`: Ist ein Schlüsselwort, das den größten maximalen Inhaltsbeitrag der Rasterelemente darstellt, die die Rasterspur belegen [Quelle-MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/grid-auto-rows?retiredLocale=de).

- `min-content`:Ist ein Schlüsselwort, das den größten minimalen Inhaltsbeitrag der Rasterelemente darstellt, die die Rasterspur belegen [Quelle-MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/grid-auto-rows?retiredLocale=de).

## Maximale und minimale Größen: `minmax([min], [max])`

Die `minmax()`-CSS-Funktion definiert einen Größenbereich[interval] größer oder gleich **_min_** und kleiner oder gleich **_max_** . Sie wird mit CSS Grids verwendet.

Also, sie ist eine Funktion die zwei Parameter annimmt, deren Werte kann `px`,`%`, `max-content`, `max-content` oder `auto` sein.

**Syntax:**` minmax(min, max)`

```css
.container {
  display: grid;
  grid-template-rows: minmax(min-content, 300px) minmax(200px, 1fr) 100px;
  grid-template-columns: 25% 25% 25% 25%;
}
```

**_Beschreibung_**

- `minmax(min-content, 300px)`: Die erste Reihe hat eine Mindesthöhe, die dem minimalen Inhalt entspricht, und eine maximale Höhe von 300px.
- `minmax(200px, 1fr)`: Die zweite Reihe hat eine Mindesthöhe von 200px und kann bis zu einem flexiblen Anteil (`1fr`) des verbleibenden Raumes einnehmen.

## Abstände zwischen Rasterzellen

Mit Hilfe der Befehle `grid-column-gap ` und `grid-row-gap ` können Abstände zwischen den Spalten bzw. Zeilen im Elternelement festgelegt werden.

**_Beispiel_** veraltete Anwendung von `grid-gap`:

```css
.container {
  grid-row-gap: 20px;
  grid-column-gap: 10px;
  /*Kurz  bzw. Äquivalent*/
  grid-gap: 10px 20px;
}
```

**_Beispiel_** moderne Anwendung von `gap`:

```css
.container {
  gap: 10px 20px;
}
```

## CSS-Rasterlayouts prüfen

Wenn ein HTML-Element auf Ihrer Seite über `display: grid` oder `display: inline-grid` darauf angewendet wurde, wird im Bedienfeld „Elemente“ daneben ein `grid`-Buttom angezeigt [Quelle](https://developer.chrome.com/docs/devtools/css/grid).

**_Grafische Hinweise_**

<img src="../assets/grid-raster.png" alt="grid-raster" width="35%">

**Mehr Lesematerial**

- [CSS Grid in vier einfachen Schritten](https://www.mediaevent.de/css/grid.html)
- [CSS-Tricks-grid](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [Using Grid Named Areas to Visualize (and Reference) Your Layout](https://css-tricks.com/using-grid-named-areas-to-visualize-and-reference-your-layout/?utm_source=chatgpt.com)
- [MDN-min-max](https://developer.mozilla.org/en-US/docs/Web/CSS/minmax)

**weitere Informationen**

- [CSS Grid Garden](https://cssgridgarden.com/) Lerne alle Funktionen von CSS Grid spielerisch
- [Grid-Vorlagen](https://gridbyexample.com/examples/)

[🔙](../README.md)
