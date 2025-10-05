## Layout-Systeme: Flexbox & CSS Grid

## Lernziele:

- Effektiven Einsatz von Flexbox für Ein‑Dimensionales Layout.
- CSS Grid für Zwei‑Dimensionales Layout verstehen und anwenden.
- Entscheidungshilfen: Wann Flexbox, wann Grid, wann Kombination.

## Layout Teil 2 (Flexbox, Grid)

### 1. **Zusammenfassung Flexbox**

- **Art des Modells**: Ein-dimensionales Layout-System (entweder Zeilen _oder_ Spalten).

- **Container**: `display: flex;` aktiviert Flexbox.
- **Ausrichtung**:

  - Hauptachse: standardmäßig horizontal (`flex-direction: row;`).
  - Änderung auf vertikal mit `flex-direction: column;`.

- **Steuerung**:

  - `justify-content` → Verteilung auf der Hauptachse.
  - `align-items` → Ausrichtung auf der Querachse.

- **Item-Kontrolle**: `flex-grow`, `flex-shrink`, `flex-basis`, oder Kurzform `flex`.
- **Einsatzgebiet**: Für kleinere, ein-dimensionale Layouts wie Navigation, Buttons, Formularelemente.

👉 [Merh darüber lesen](./docs/flexbox.md)

---

### 2. **Zusammenfassung Grid**

- **Art des Modells**: Zwei-dimensionales Layout-System (Zeilen _und_ Spalten gleichzeitig).
- **Container**: `display: grid;` aktiviert Grid.
- **Struktur**:

  - `grid-template-columns` und `grid-template-rows` definieren Spalten und Zeilen.
  - `gap` legt Abstände zwischen den Zellen fest.

- **Platzierung**:

  - Items können mit `grid-column` und `grid-row` über mehrere Spalten oder Zeilen gestreckt werden.
  - `justify-items`, `align-items`, `justify-content`, `align-content` steuern Positionierungen.

- **Flexibilität**: Mit Funktionen wie `fr`, `minmax()`, oder `auto-fit/auto-fill` lassen sich responsive Layouts bauen.
- **Einsatzgebiet**: Für komplexe, zwei-dimensionale Layouts wie ganze Seiten oder Dashboard-Strukturen.

👉 [Mehr darüber lesen](./docs/grid.md)

### 3. **Vergleichstabelle Flexbox vs. Grid**

| Merkmal                   | Flexbox                                                 | Grid                                                  |
| ------------------------- | ------------------------------------------------------- | ----------------------------------------------------- |
| **Layout-Typ**            | Ein-dimensional (Zeile **oder** Spalte)                 | Zwei-dimensional (Zeile **und** Spalte)               |
| **Container-Aktivierung** | `display: flex;`                                        | `display: grid;`                                      |
| **Hauptsteuerung**        | `flex-direction`, `justify-content`, `align-items`      | `grid-template-rows`, `grid-template-columns`, `gap`  |
| **Ausrichtung**           | Entlang Haupt- und Querachse                            | Entlang eines Rasters (Zeilen/Spalten)                |
| **Platzierung Items**     | Automatische Verteilung entlang der Achse               | Exakte Platzierung mit `grid-row` / `grid-column`     |
| **Flexibilität**          | Items passen sich Platz an (`flex-grow`, `flex-shrink`) | Sehr flexibel durch `fr`, `minmax()`, `auto-fit/fill` |
| **Typische Nutzung**      | Kleine Komponenten (Navigation, Formulare, Buttons)     | Komplexe Layouts (Seiten, Dashboards, Bereiche)       |

## Referenz

👉 [CSS-Rasterkurs – Das einzige Raster-Tutorial, das Sie jemals brauchen werden!](https://www.youtube.com/watch?v=JYfiaSKeYhE) (Ganz neue)
👉 [Grid Stacking vs. Position Absolute – Was ist für Sie am besten?](https://www.youtube.com/watch?v=3Kf03veuJnc) (Ganz neue)

- [CSS Tricks Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- [Flexbox Froggy](https://flexboxfroggy.com/)
- [Flexbox Zombies](https://mastery.games/flexboxzombies/)
- [Flexbox Defense](http://www.flexboxdefense.com/)
