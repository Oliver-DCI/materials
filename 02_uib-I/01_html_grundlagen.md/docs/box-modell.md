## Das CSS Box-Modell

Das **CSS Box Model** bildet das Fundament jeder Gestaltung, da der Browser **jedes HTML-Element** als eine steuerbare, rechteckige Box interpretiert. Das Verständnis dieses Modells ist **unerlässlich** für die korrekte Umsetzung jedes Web-Layouts

**Warum ist das CSS Box-Modell wichtig?**

Das Verständnis des Box-Modells ermöglicht es Webdesignern:

- Die Darstellung von HTML-Elementen als Boxen zu verstehen.
- Die Positionierung von Boxen zu kontrollieren, um ein sauberes Layout zu gewährleisten.
- Die Größe und den Abstand von Boxen anzupassen, um das gewünschte Design zu erreichen.

Ein tiefes Verständnis des CSS Box Models ist essenziell und vereinfacht die gesamte Webseiten-Gestaltung.

Das folgenden Bild zeigt, wie diese Bereiche zusammenhängen.

![Das Box Modell](../assets/box-modell.png)

### 1. HTML: Block und Inline-Elemente `display`

Diese CSS-Eigenschaft legt fest, ob ein **HTML-Element** als **Block** oder **Inline-Box** behandelt wird und welches Layout für seine untergeordneten Elemente verwendet wird. z.B.:

- **Flow-layout**
- **Grid**
- **Flex**

### 1.1 Der Elementfluss: `block` vs. `inline`

Bevor wir die Box gestalten, müssen wir wissen, wie sie sich standardmäßig auf der Seite verhält. Dies wird durch die display-Eigenschaft gesteuert.

| Typ              | Eigenschaft        | Verhalten und Regeln                                                                                                                                                                                          | Analogie                      |
| ---------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| **Block**        | `display : block`  | **Stacking:** Beginnt immer in einer **neuen Zeile**. Breite: Nimmt standardmäßig die volle verfügbare Breite ein. **Steuerbar**: Akzeptiert `width`, `height`, `padding` und `margin` auf allen vier Seiten. | Ein **stapelbarer Legostein** |
| **Inline**       | `display : inline` | **Flowing:** Fließt i**m Textfluss** neben anderen Inline-Elementen. **Breite:** Ist nur so breit wie der Inhalt selbst. Limitiert: Ignoriert `width`, `height` und vertikale Abstände (`margin-top/bottom`). | Ein **Buchstabe** im Satz     |
| **Inline-block** | `inline-blocke`    | Das HTML-Element wird als Inline-Block-Element gerendert. Es nimmt nur so viel Platz wie nötig ein und erlaubt die Änderung von Breite und Höhe.                                                              |                               |
| **Nichts**       | `none`             | Das HTML-Element wird nicht gerendert und ist im Dokument unsichtbar. Es nimmt keinen Platz ein und beeinflusst nicht das Layout der Seite.                                                                   |                               |

### 1.3 Die Eigenschaft: `box-sizing`

Die CSS-Eigenschaft `box-sizing` ermöglicht es, zu steuern, wie die Größe von Elementen im Box-Modell berechnet wird. Standardmäßig wird die Größe eines Elements basierend auf seinem Inhalt, dem Padding, dem Border und dem Margin berechnet.

Die `box-sizing`-Eigenschaft erlaubt es jedoch, diese Berechnung zu ändern und festzulegen, an welcher Stelle des Box-Modells die Größe eines Elements berechnet werden soll.

Es gibt zwei Hauptwerte für die `box-sizing`-Eigenschaft:
| Wert | Beschreibung |
|---------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `content-box` | Die Größe eines Elements wird basierend auf dem Inhalt, dem Padding und dem Border berechnet. Das bedeutet, dass die Breite und Höhe nur den Inhalt und das Padding umfassen, nicht jedoch den Border oder das Margin. |
| `border-box` | Die Größe eines Elements wird basierend auf dem Inhalt, dem Padding und dem Border berechnet. Das bedeutet, dass die Breite und Höhe auch den Border und das Padding einschließen. |

Die Verwendung von `border-box` kann in vielen Fällen praktisch sein, da es einfacher ist, die Größe von Elementen zu steuern, insbesondere wenn Sie Margin und Padding hinzufügen. Es kann auch helfen, unerwartete Verschiebungen im Layout zu vermeiden.

### Syntax:

```css
/* Standardwert */
box-sizing: content-box;

/* Alternativer Wert */
box-sizing: border-box;
```

### Das Box-Modell im Detail

Das Box-Modell besteht aus verschiedenen Teilen, die die Struktur und das Erscheinungsbild einer Box definieren:

![Das Box-Modell im Details ](../assets/voll-box-modell.png)

## Referenz

- [CSS: DAS BOX-MODELL](https://www.lucyconrad.org/index.php/seminare/software-interaktive-medien/html-grundlagen/11-das-box-modell)

- [Shorthand-properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Shorthand_properties)

- [Mit »box-sizing: border-box;« das CSS Box Model verändern](https://kulturbanause.de/blog/mit-box-sizing-border-box-das-css-box-model-verandern/)

- [CSS-Tutorial: Einführung in Cascading Style Sheets](https://www.ionos.de/digitalguide/websites/webdesign/css-lernen-leicht-gemacht/)

[🔙](../README.md)
