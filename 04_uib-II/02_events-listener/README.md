# DOM-Ereignisse

**DOM-Ereignisse** (Events) sind Signale, die im **Document Object Model (DOM)** auftreten, wenn eine **Interaktion** (durch einen Benutzer oder das System) mit einer Webseite stattfindet. Sie sind die Grundlage für die Dynamik auf jeder modernen Website.

![click](./assets/intro-events.png)

## 1\. Das Zuhören: `addEventListener()`

Der zentrale Mechanismus, um auf ein Ereignis zu reagieren, ist die Methode `addEventListener()`. Sie weist einem HTML-Element (dem sogenannten **EventTarget**) eine Funktion zu, die ausgeführt werden soll, sobald das definierte Ereignis eintritt.

### Syntax

```ts
EventTarget.addEventListener(type, listener, options);
```

| Parameter                | Beschreibung                                                                | Beispiel                             |
| :----------------------- | :-------------------------------------------------------------------------- | :----------------------------------- |
| **`type`**               | Ein String, der den Ereignistyp angibt.                                     | `"click"`, `"mouseover"`, `"submit"` |
| **`listener`**           | Die **Callback-Funktion**, die ausgeführt wird, wenn das Ereignis eintritt. | `(event) => { /* Code hier */ }`     |
| **`options`** (optional) | Ein Objekt, das erweiterte Einstellungen festlegt (z.B. `capture: true`).   | `{ once: true }`                     |

### **Wichtige Beispiele für Ereignisse:**

- **Beim Klicken** eines Buttons (`click`)
- **Beim vollständigen Laden** eines Dokuments (`load`, `DOMContentLoaded`)
- **Beim Abschicken** eines Formulars (`submit`)
- **Beim Bewegen** der Maus über ein Element (`mouseover`, `mouseleave`)
- **Beim Drücken** einer Taste auf der Tastatur (`keydown`)

---

## 2\. Das Event-Objekt – Was ist passiert?

Wenn ein Ereignis ausgelöst wird, erzeugt der Browser ein **Event-Objekt** und übergibt es automatisch als erstes Argument an die Listener-Funktion. Dieses Objekt ist eine Fundgrube an Informationen über das Geschehene.

### Wichtige Eigenschaften und Methoden

| Name                          | Typ     | Beschreibung                                                                                                           |
| :---------------------------- | :------ | :--------------------------------------------------------------------------------------------------------------------- |
| **`event.target`**            | Element | Das **konkrete Element**, auf dem das Ereignis **ursprünglich** ausgelöst wurde.                                       |
| **`event.currentTarget`**     | Element | Das **Element**, an dem der Listener **aktuell** angehängt ist.                                                        |
| **`event.type`**              | String  | Der Name des ausgelösten Ereignisses (z.B. `"click"`).                                                                 |
| **`event.preventDefault()`**  | Methode | Verhindert die **Standardaktion** des Browsers (z.B. verhindert das Neuladen der Seite beim `submit` eines Formulars). |
| **`event.stopPropagation()`** | Methode | Stoppt den **Event-Flow** (Bubbling/Capturing).                                                                        |

```ts
const button = document.getElementById("myButton");

button.addEventListener("click", (e) => {
  // 'e' (oder 'event') ist das Event-Objekt
  console.log("Geklicktes Element:", e.target);
  // e.preventDefault() ist hier meist unnötig, aber gut zu kennen!
});
```

---

## 3\. 🌊 Der Event-Flow: Bubbling und Capturing

### Propagation

![](https://miro.medium.com/v2/resize:fit:1400/1*Rhfwn-IFrqC-fZm9UpOiRw.png)
**Event-Propagation** (Ausbreitung von Ereignissen) beschreibt den gesamten Weg, den ein Ereignis nimmt, sobald es auf einem HTML-Element ausgelöst wird. Man kann sich dies wie **einen Stromfluss durch das DOM** (Document Object Model) vorstellen.

Das **DOM** ist die hierarchische Struktur einer Webseite (Eltern-, Kind- und Geschwisterelemente), die das Ereignis von der Wurzel bis zum Zielelement und wieder zurück durchlaufen muss.

---

## 🌊 Der Event-Flow: Propagation, Capturing & Bubbling

Wenn ein Ereignis (z.B. ein **Klick**) auf einem Element ausgelöst wird, durchläuft es die gesamte **DOM-Struktur**. Diesen Durchlauf nennt man **Event-Propagation** (Ereignisausbreitung). Der Ablauf erfolgt strikt in drei Phasen:

### Die drei Phasen der Ereignisausbreitung

### A. Capturing-Phase (Abwärts) 🎣

Das Ereignis startet beim **`window`**-Objekt (der Wurzel des DOM-Baums) und wandert von dort **abwärts** durch alle Elternelemente, bis es das Zielelement erreicht.

### B. Target-Phase (Ziel) 🎯

Das Ereignis erreicht das **Zielelement** (**`event.target`**), also das spezifische Element, auf dem die Interaktion (z.B. der Klick) stattgefunden hat. Hier werden alle Listener ausgelöst, die direkt an dieses Element gebunden sind.

### C. Bubbling-Phase (Aufwärts) 🫧

Nachdem das Ereignis das Ziel erreicht hat, wandert es **aufwärts** durch alle Elternelemente zurück bis zum **`window`**-Objekt.

---

## 2\. Standardverhalten und Aktivierung

### Standardverhalten (Bubbling)

Standardmäßig werden Listener, die Sie mit `addEventListener()` hinzufügen, nur während der **Bubbling-Phase** ausgelöst. Das bedeutet, dass ein Klick auf ein Kind-Element auch von dessen **Elternelementen** (z.B. dem umschließenden `div` oder dem `body`) abgefangen werden kann, da das Ereignis nach oben "blubbert".

### Capturing aktivieren

Wenn du möchtest, dass ein Listener bereits in der **Capturing-Phase** reagiert (also **bevor** das Ereignis das Zielelement erreicht), müsst du die `options` im `addEventListener` entsprechend setzen:

```ts
// Der Listener reagiert, bevor das Event das Element erreicht.
document.body.addEventListener("click", meineFunktion, { capture: true });
```

---

## 3\. 🔀 Event Delegation (Best Practice)

Die **Bubbling-Phase** ist die Grundlage für die **Event Delegation (Ereignis-Delegierung)**, eine wichtige **Best Practice**.

- **Konzept:** Statt jedem Element in einer dynamischen Liste (z.B. 100 Listenelementen) einen separaten Listener zuzuweisen, hängen Sie **einen einzigen Listener** an das **gemeinsame Elternelement** an.

- **Vorteil:** Durch das Bubbling fängt der Eltern-Listener alle Klicks der Kinder ab. Mit **`event.target`** können Sie dann im Listener feststellen, welches spezifische Kind-Element die Aktion ausgelöst hat, und darauf reagieren. Dies **spart Speicher** und ist deutlich **performanter**.

---

## 4\. 🗂️ Kategorien von Ereignissen

| Kategorie         | Ereignisse                                                             | Beschreibung                                                                    |
| :---------------- | :--------------------------------------------------------------------- | :------------------------------------------------------------------------------ |
| **Maus**          | `click`, `dblclick`, `mouseover`, `mouseleave`, `mousedown`, `mouseup` | Interaktion mit der Maus (Klick, Hover, Halten der Taste).                      |
| **Tastatur**      | `keydown`, `keyup`, `keypress`                                         | Wird beim Drücken oder Loslassen einer Taste ausgelöst.                         |
| **Formular**      | `submit`, `change`, `input`, `focus`, `blur`                           | Reaktionen auf Formularaktionen (Absenden, Wertänderung, Fokussierung).         |
| **Seite/Browser** | `load`, `DOMContentLoaded`, `resize`, `scroll`                         | Durch den Browser oder das Dokument ausgelöste Ereignisse (Ladezustand, Größe). |
| **Touch**         | `touchstart`, `touchmove`, `touchend`                                  | Interaktion auf Touch-Geräten.                                                  |

---

### Events für Formulare

**Die wichtigsten Events für die Arbeit mit Formularen in JavaScript sind:**
| Event | Ausgelöst, wenn... | Zweck |
| :--- | :--- | :--- |
| **`submit`** | Der Benutzer versucht, das **Formular abzuschicken** (durch Klicken des Submit-Buttons oder Drücken von Enter). | **Wichtigstes Formular-Event.** Zur Validierung und zum Verhindern des Neuladens der Seite (`event.preventDefault()`). |
| **`input`** | Der Wert eines Feldes bei **jeder einzelnen Tasteneingabe** sofort geändert wird. | **Live-Feedback**, Zeichenzählung, sofortige Filterung. |
| **`change`** | Der Wert eines Feldes geändert wird **und** das Feld den Fokus verliert (oder bei `select`/`checkbox` sofort). | **Endgültige Wertprüfung** oder Reaktionen auf eine Dropdown-Auswahl. |
| **`focus`** | Ein Formularelement **ausgewählt** wird (der Cursor erscheint im Feld). | Hebt das aktive Feld optisch hervor. |
| **`blur`** | Ein Formularelement **den Fokus verliert** (der Benutzer klickt woanders hin). | Zur **Validierung** direkt nach Abschluss der Eingabe (wenn man nicht das `change`-Event verwenden möchte). |

## Aufgabe

- [251007-uib-II-dom-events](https://classroom.github.com/a/D4u37esL)

## Referenzen

- [MDN - addEventListener()](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener)
- [MDN - Event Bubbling and Capturing](https://www.google.com/search?q=https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events%23event_bubbling_and_capture)
- [MDN - Event.preventDefault()](https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault)
- [TS- DOM Manipulation](https://www.typescriptlang.org/docs/handbook/dom-manipulation.html)
