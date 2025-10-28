## CSS Positionierung

### Lernziele

- Verständnis des normalen Dokumentenflusses und der Einflussnahme durch `position`.

- **Positionierung:** Der Standard-Elementfluss, und wie `position` (`static`, `relative`, `absolute`, `fixed`, `sticky`) ihn bricht.
- **Background** `background-image:`
- **Zentrieren:** Techniken für Text (`text-align`) und Block-Elemente (`margin: auto`).

- Verständnis von Offset-Eigenschaften (`top`, `right`, `bottom`, `left`) und Stack-Kontext (`z-index`).

---

![css position](https://cdn.hashnode.com/res/hashnode/image/upload/v1622462308884/fwFzqxheC.png)

### 1. `position`-Eigenschaften

Hier ist eine strukturierte Tabelle mit allen wichtigen Informationen zu den CSS-Positionierungstypen. Ich habe sie erweitert um zusätzliche Hinweise sowie Beispielcodes, sodass die Unterschiede klar erkennbar sind:

| Positionstyp          | Beschreibung                                                                                                                        | Bezugspunkt für Offset (`top`, `left`, etc.)          | Beispielcode                                                                      |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | --------------------------------------------------------------------------------- |
| **static** (Standard) | Standardwert; Element bleibt im normalen Dokumentenfluss, Offsets (`top`, `left`) haben **keine Wirkung**                           | Kein Bezugspunkt, da Offsets nicht greifen            | `.box { position: static; top: 20px; }`                                           |
| **relative**          | Element bleibt im Fluss, aber **Offsets verschieben es optisch** (nimmt trotzdem Platz im Layout ein)                               | Ursprüngliche Position im Fluss                       | `.box { position: relative; top: 20px; left: 10px;}`                              |
| **absolute**          | Element wird aus dem Fluss entfernt; wird relativ zum **nächsten positionierten Vorfahren** positioniert (oder `body` falls keiner) | Nächster Vorfahre mit `position` ≠ static             | `.parent { position: relative; } .child { position: absolute; top: 0; right: 0;}` |
| **fixed**             | Element wird aus Fluss entfernt und **immer relativ zum Viewport** positioniert                                                     | Viewport (Bildschirmbereich, unabhängig vom Scrollen) | `.box { position: fixed; bottom: 0; right: 0;}\`                                  |
| **sticky**            | Hybrid zwischen `relative` und `fixed`; bleibt **zuerst im Fluss**, klebt dann beim Scrollen am Viewport                            | Nächstgelegener Scroll-Container (meist `viewport`)   | `.box { position: sticky; top: 0;}`                                               |

---

- `position: static` (Standard),

- `relative` (Offset ohne Entfernen aus Fluss),

- `absolute` (Entfernt aus Fluss; Bezug: nächster positionierter Vorfahre),

- `fixed` (Viewport-bezogen),

- `sticky` (Verhalten beim Scrollen).

#### **1.1 Stacking Context & `z-index`**

Der `z-index` in CSS ist eine Eigenschaft, die die Stapelreihenfolge von positionierten Elementen definiert. Das bedeutet, dass sie bestimmt, welches Element in einer Überlappungssituation oben, in der Mitte oder unten angezeigt wird. Der z-index ist nur anwendbar auf Elemente mit den CSS-Eigenschaften `position: relative`, `position: absolute`, `position: fixed`, oder `position: sticky`.

**Einfache Erklärung**

Höherer z-index: Das Element liegt weiter oben.

Niedrigerer z-index: Das Element liegt weiter unten.

Gleicher z-index: Elemente werden in der Reihenfolge ihres Auftretens im HTML angezeigt.

<div>

<img  src="./assets/z-index-1.png"  alt="z-index"  width="60%">

<img  src="./assets/z-index-2.png"  alt="z-index2"  width="38%">

</div>

## 🎨 2. CSS Background: `background-color ` & `background-image:`

Der Hintergrund eines jeden HTML-Elements ist deine leere Leinwand, und die **`background`**-Eigenschaften sind deine Pinsel und Farben. Beginne damit, das Fundament zu legen, mit:

- **`background-color`** bestimmst du eine kraftvolle Grundfarbe, die auch als Backup dient, wenn Bilder einmal nicht geladen werden können.

- **`background-image`** ermöglicht es dir, nicht nur lokale oder entfernte Bilder zu verwenden, sondern auch dynamische **Farbverläufe** wie:
  - `linear-gradient`
  - `radial-gradient`
  - `conic-gradient`
  - `repeating`

### 2.1. Die **`background-image`** Eigenschaft

Diese Eigenschaft ist das Herzstück der visuellen Gestaltung und legt fest, was überhaupt im Hintergrund deines Elements angezeigt wird. Sie bietet dir vielfältige Möglichkeiten:

| Eigenschafts-Wert           | Beschreibung                                                                                                                   | Wo verwendbar?                                                           |
| :-------------------------- | :----------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------- |
| **`url()`**                 | Setzt ein **Bild** als Hintergrund. Du kannst lokale Pfade (`url("bild.jpg")`) oder externe Quellen verwenden.                 | Ideal für Logos, Hero-Bilder, Texturen oder Icons.                       |
| **`linear-gradient()`**     | Erzeugt einen **geradlinigen Farbverlauf** (z.B. von oben nach unten oder in einem bestimmten Winkel).                         | Für moderne Header, farbige Überlagerungen oder ansprechende Buttons.    |
| **`radial-gradient()`**     | Erzeugt einen **kreisförmigen oder elliptischen Farbverlauf**, der von einem Punkt aus startet.                                | Für Vignetten-Effekte, Lichtakzente oder runde UI-Elemente.              |
| **`conic-gradient()`**      | Erzeugt einen **konischen Farbverlauf** (Tortenstück- oder Kreismuster), der um einen Mittelpunkt rotiert.                     | Für Farbkreise, Diagramme oder spezielle geometrische Muster.            |
| **`repeating-*gradient()`** | Die Wiederholungs-Varianten (z.B. `repeating-linear-gradient`) erzeugen **beeindruckende, durchgehende Muster** aus Verläufen. | Für nahtlose Streifenmuster oder subtile, grafische Hintergrundtexturen. |
| **`none`**                  | Entfernt alle Hintergrundbilder und Verläufe.                                                                                  | Zur Deaktivierung eines Hintergrunds, z.B. bei Hover-Zuständen.          |

---

### 2. 2 Die **Positionierungs- und Größen-Eigenschaften**

Diese Gruppe von Eigenschaften gibt dir die präzise Kontrolle darüber, wo das Bild sitzt und wie es skaliert wird.

| Eigenschaft               | Zweck und kreative Kontrolle                                                                                                                                                  | Wo verwendbar?                                                                                               |
| :------------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------- |
| **`background-position`** | Bestimmt den **Startpunkt** deines Hintergrundbildes. Nutze Schlüsselwörter wie `center`, `top right` oder präzise Angaben in Pixeln (`50px 100px`) oder Prozent (`50% 50%`). | Für die exakte Ausrichtung von Logos oder um den wichtigsten Teil eines großen Fotos in den Fokus zu rücken. |
| **`background-size`**     | Definiert die **Größe** des Bildes. Die wichtigsten Werte sind:                                                                                                               | Für die Skalierung von Bildern auf allen Geräten.                                                            |
|                           | – **`cover`**: Skaliert das Bild, um das Element komplett **auszufüllen**, wobei Teile des Bildes abgeschnitten werden können.                                                | Ideal für **Hero-Sektionen**, die immer den gesamten verfügbaren Raum abdecken sollen.                       |
|                           | – **`contain`**: Skaliert das Bild so groß wie möglich, damit es **komplett sichtbar** ist. Es können dabei leere Bereiche entstehen.                                         | Perfekt für Produktbilder oder Grafiken, die nicht beschnitten werden dürfen.                                |
|                           | – **Längen** (`50% 50%`, `auto`): Für manuelle Skalierung.                                                                                                                    | Wenn du Bilder bewusst verkleinern oder auf feste Größen setzen möchtest.                                    |
| **`background-repeat`**   | Legt fest, ob und wie das Bild **gekachelt** (wiederholt) wird. Wichtige Werte sind: `no-repeat`, `repeat-x` (horizontal), `repeat-y` (vertikal) oder das einfache `repeat`.  | Für das Setzen von **Texturen und Mustern** oder um zu verhindern, dass ein einzelnes Bild gekachelt wird.   |

---

### 2.3. **Erweiterte Kontroll-Eigenschaften**

Diese Eigenschaften ermöglichen fortgeschrittene Effekte und präzise Kontrolle über die Sichtbarkeit und das Scroll-Verhalten.

| Eigenschaft                 | Zweck und kreative Kontrolle                                                                                                                      | Wo verwendbar?                                                                                                                           |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| **`background-attachment`** | Bestimmt, ob das Bild beim Scrollen **fixiert** bleibt. Wichtige Werte:                                                                           | Für beeindruckende Effekte.                                                                                                              |
| **`background-origin`**     | Definiert den **Ursprung** der Positionierung (ab wo beginnt `background-position` zu messen). Werte: `border-box`, `padding-box`, `content-box`. | Nützlich, wenn du genaue Kontrolle über den Startpunkt innerhalb von Rändern und Abständen benötigst.                                    |
| **`background-clip`**       | Definiert, in welchem Bereich der Hintergrund **sichtbar** ist. Das ist entscheidend, um den Hintergrund auf den Inhalt zuzuschneiden.            | Besonders wirkungsvoll, um den Hintergrund nur durch den **Text** scheinen zu lassen, wenn es mit der `text-fill-color` kombiniert wird. |
| **`background-blend-mode`** | Legt fest, wie das Hintergrundbild mit der **Hintergrundfarbe** oder anderen Hintergrundbildern **vermischt** wird.                               | Für kreative und dramatische **Farbfilter** (z.B. `multiply`, `lighten`), um Bildern einen einheitlichen Look zu geben.                  |

**Beispiel:** für eine Element mit mehreren expliziten Eigenschaften

```css
#element {
  background-color: #f0f0f0;
  background-image: url("img.png");
  background-repeat: repeat;
  background-position: center;
  background-size: cover;
  background-origin: border-box;
}
```

**Beispiel:** für eine Element mit mehreren Eigenschaften (**_shorthand_**)

```css
#element {
  background: #f0f0f0 ur("img.png") repeat center cover border-box;
  /* oder */
  background: #f0f0f0 ur("img.png") repeat center/cover border-box;
}
```

## 3. Responsives Layout

![responsive](https://www.webfx.com/wp-content/uploads/2021/10/iStock-612224522.jpg)

### 3.1 Responsive Design

Responsive Design ist eine Technik, die es ermöglicht, dass eine Webseite auf verschiedenen Geräten und Bildschirmgrößen gut aussieht und funktioniert. Das Ziel ist es, dass die Webseite auf jedem Gerät optimal dargestellt wird.

#### Mobile First

Mobile First ist eine Design Philosophie, die besagt, dass eine Webseite zuerst für mobile Geräte entwickelt wird und dann für größere Bildschirme. Der Vorteil ist eine bessere Performance und eine bessere Usability auf mobilen Geräten.

Das bedeutet, wenn wir eine Webseite entwickeln, fangen wir mit einem Mobile Gerät (am besten eine kleine) an und arbeiten uns dann zu größeren Geräten vor.

`Wenn wir das gegenteil machen, also zuerst für Desktop entwickeln, dann müssen wir die Webseite für mobile Geräte anpassen. Das kann zu Problemen führen, weil wir dann unnötige CSS Regeln schreiben müssen, um die Webseite für mobile Geräte zu optimieren.`

### 3.2 Media Queries and Breakpoints

Media Queries sind CSS Regeln, die es ermöglichen, dass eine Webseite auf verschiedenen Geräten und Bildschirmgrößen gut aussieht und funktioniert. Das bedeutet, dass wir die Webseite für verschiedene Bildschirmgrößen optimieren können.

Breakpoints sind die Punkte, an denen die Webseite ihre Darstellung ändert. Das bedeutet, dass wir die Webseite für verschiedene Bildschirmgrößen optimieren können.

Das bedeutet, dass wir die Webseite für verschiedene Bildschirmgrößen optimieren können.

**Beispiel:**

```css
@media screen and (max-width: 600px) {
  body {
    background-color: lightblue;
  }
}
```

In diesem Beispiel wird die Hintergrundfarbe des `body` Elements auf `lightblue` gesetzt, wenn die Bildschirmgröße kleiner als `600px` ist.

```css
@media screen and (min-width: 900px) {
  body {
    background-color: lightblue;
  }
}
```

In diesem Beispiel wird die Hintergrundfarbe des `body` Elements auf `lightblue` gesetzt, wenn die Bildschirmgröße größer als `900px` ist.

```css
@media screen and (min-width: 600px) and (max-width: 900px) {
  body {
    background-color: lightblue;
  }
}
```

In diesem Beispiel wird die Hintergrundfarbe des `body` Elements auf `lightblue` gesetzt, wenn die Bildschirmgröße zwischen `600px` und `900px` ist.

Oft musssen wir mehrere bedinungen um **Media Queries konflikte zu vermeiden**.

### 3.2 Common Breakpoints

Hier ist eine übersichtliche Tabelle mit den gängigen Breakpoints, verbessert und klar dargestellt:

| Größe                   | Bezeichnung        | Bildschirmbreite | Typische Nutzung / Geräte 📱💻            |
| ----------------------- | ------------------ | ---------------- | ----------------------------------------- |
| Extra small (XS)        | Sehr kleine Geräte | `< 576px`        | Smartphones im Hochformat 📱              |
| Small (S)               | Kleine Geräte      | `≥ 576px`        | Smartphones im Querformat, kleine Tablets |
| Medium (M)              | Mittlere Geräte    | `≥ 768px`        | Tablets, kleine Notebooks                 |
| Large (L)               | Große Geräte       | `≥ 992px`        | Laptops, Standard-Bildschirme 💻          |
| Extra large (XL)        | Sehr große Geräte  | `≥ 1200px`       | Große Desktops, weite Bildschirme 🖥️      |
| Extra extra large (XXL) | Extra große Geräte | `≥ 1400px`       | Ultra-Wide-Monitore, große Desktops 🖥️    |

---

📌 **Hinweis:**
Die meisten Geräte liegen zwischen **320px und 1920px**. Deshalb sollten Webseiten besonders für diesen Bereich **responsiv** gestaltet werden.

✨ Tipp: Arbeite **mobile-first** – das heißt, beginne mit der Gestaltung für kleine Bildschirme und erweitere dann für größere.

### 3.3 Fluid Layout

Ein Fluid Layout ist ein Layout, das sich an die Bildschirmgröße anpasst. Das bedeutet, dass die Breite der Elemente in Prozent angegeben wird und nicht in Pixel. Das hat den Vorteil, dass die Webseite auf jedem Gerät gut aussieht und funktioniert.

Das vermeidet viele Media Queries und Breakpoints, weil die Elemente sich automatisch an die Bildschirmgröße anpassen.

Manchmal ist das schwirig oder unmöglich, weil manche Elemente eine feste Breite haben müssen. In diesem Fall kann man Media Queries und Breakpoints verwenden.

---

## Aufgabe

- [250930-uib-postion-background](https://classroom.github.com/a/47P4fLc3)

## Referenz

- [ unsplash fotos Blumen](https://unsplash.com/de/s/fotos/blumne)

- [Background images with HTML & CSS(youtube-video)](https://www.youtube.com/watch?v=zHZRFwWQt2w)

- [pelxes-Bilder](https://www.pexels.com/de-de/)

- [Responsives best practice](https://dev.to/linusmwiti21/best-practises-for-building-responsive-design-in-2024-48c4)

- [MDN - bacground-attachament](https://developer.mozilla.org/en-US/docs/Web/CSS/background-attachment)

- [MDN - bacground-size](https://developer.mozilla.org/en-US/docs/Web/CSS/background-size)

- [MDN - bacground-position](https://developer.mozilla.org/en-US/docs/Web/CSS/background-position)
