# 🌳 Document Object Model (DOM)

![](https://miro.medium.com/v2/resize:fit:720/format:webp/1*zG3vs6UzeAMDFunmWlY_Jg.jpeg)
Das **Document Object Model (DOM)** ist eine **Programmierschnittstelle (API)**, die es ermöglicht, den **Inhalt, die Struktur und das Styling** von HTML- oder XML-Dokumenten per JavaScript zu **lesen und zu verändern**.

Man kann sich das DOM als **Baumstruktur** vorstellen:

- Jeder **Tag** ist ein **Element-Knoten** 🌿
- Jedes **Attribut** ist ein **Attribut-Knoten** ⚙️
- Jeder **Text** ist ein **Text-Knoten** ✍️

---

## 🔑 Kernpunkte

- 🎯 **Zweck:** Elemente auf einer Webseite **auslesen, hinzufügen, verändern oder löschen**.
- 🌲 **Struktur:** Darstellung als **Baum-Hierarchie** – Wurzel, Eltern, Kinder, Geschwister.
- 🏠 **Wurzel:** Das Objekt **`document`** repräsentiert die gesamte Seite.
- 🌐 **Implementierung:** Standardisierte API, von allen modernen Browsern unterstützt.

---

## 🎓 Ziel

Mit JavaScript über das DOM auf Elemente zugreifen, um **interaktive Webseiten** zu gestalten.

---

## 📚 Beispiel: DOM als Baum

HTML:

```html
<!DOCTYPE html>
<html>
  <body>
    <h1 id="title">Hallo DOM</h1>
    <p class="text">Das ist ein Absatz.</p>
  </body>
</html>
```

**DOM-Struktur (vereinfacht):**

```ts
document
└── html
    └── body
        ├── h1#title
        │    └── "Hallo DOM"
        └── p.text
             └── "Das ist ein Absatz."
```

---

## 🛠️ Zugriff mit JavaScript

### 1. Element auswählen

```js
let title = document.getElementById("title");
```

### 2. Inhalt ändern

```js
title.textContent = "Willkommen im DOM!";
```

### 3. Neues Element hinzufügen

```js
let newParagraf = document.createElement("p");
newParagraf.textContent = "Ich wurde per TS bzw. JS erstellt.";
document.body.appendChild(newParagraf);
```

### 4. Element stylen

```js
newParagraf.style.color = "text-blue-400";
newParagraf.style.fontWeight = "font-bold";
```

---

## 📌 Merke

- Alles beginnt mit **`document`** 🏠
- Der DOM-Baum hat **Knoten**, die man **lesen, verändern oder löschen** kann ✂️
- Über **Methoden** wie `getElementById()`, `querySelector()` oder `createElement()` kann man direkt mit den Elementen arbeiten ⚡

---

## 🌳 1. Die 4 wichtigsten Knotentypen

Im DOM ist **alles ein Knoten (Node)**.
Das gesamte HTML-Dokument wird als **Baumstruktur** dargestellt, in dem jedes Tag, jedes Attribut und sogar der Text als eigener **Knotentyp** existiert.

---

| 🌐 Knotentyp    | Erklärung                                                         | Beispiel im Code                                |
| :-------------- | :---------------------------------------------------------------- | :---------------------------------------------- |
| **📄 Document** | Die **Wurzel** des Baumes – repräsentiert die komplette Webseite. | `document.title // gibt den Seitentitel zurück` |
| **🔲 Element**  | Ein HTML-Tag, z. B. `<div>`, `<h1>`, `<p>`.                       | `let p = document.querySelector("p");`          |
| **⚙️ Attribut** | Eigenschaften von Elementen wie `src`, `class`, `href`.           | `img.setAttribute("src", "bild.png");`          |
| **✍️ Text**     | Der eigentliche Text, der zwischen den Tags steht.                | `p.textContent = "Hallo Welt";`                 |

---

### 💡 Beispiel: DOM-Baum für ein kleines HTML

HTML:

```html
<p class="info">Hallo Welt</p>
```

DOM-Knoten:

```
Element: <p>
 ├─ Attribut: class="info"
 └─ Text: "Hallo Welt"
```

---

👉 **Merke:**

- Ohne **Document** kein Einstieg (alles beginnt mit `document`).
- **Elemente** sind die Bausteine der Seite.
- **Attribute** geben den Elementen Eigenschaften.
- **Texte** sind der eigentliche sichtbare Inhalt.

---

## 2. Elemente auswählen (Selektoren)

Um ein Element zu bearbeiten, muss es zuerst ausgewählt werden.
Man kann auf einer Webseite Elemente auswählen, um dann Informationen hinzuzufügen oder zu ändern. Dazu gibt es verschiedene Methoden.

Die Argumente werden in einfachen oder doppelten Anführungszeichen angegeben.
Wenn mehrere Elemente ausgewählt werden, speichert JavaScript diese in einem Array-ähnlichen Objekt.
Die Reihenfolge richtet sich nach ihrem Auftreten im HTML-Dokument, beginnend mit Index **0**.

Beispiel:

```ts
// getElementsByTagName, gibt immer ein Array zurück
let fisrtParagraf = document.getElementsByTagName("p")[0]; // wählt den ersten Absatz aus
```

---

### Übersicht der Selektoren in JavaScript

| Methode                    | Zweck                                                                            | Beispiel                                      |
| :------------------------- | :------------------------------------------------------------------------------- | :-------------------------------------------- |
| `getElementById()`         | Wählt **ein einzelnes** Element über seine **ID**.                               | `document.getElementById("main")`             |
| `getElementsByClassName()` | Wählt **alle Elemente** mit einem bestimmten **Klassennamen** (Array-ähnlich).   | `document.getElementsByClassName("karte")[0]` |
| `getElementsByTagName()`   | Wählt **alle Elemente** mit einem bestimmten **HTML-Tag** (Array-ähnlich).       | `document.getElementsByTagName("p")[0]`       |
| `getElementsByName()`      | Wählt **alle Elemente** mit einem bestimmten **name-Attribut** (Array-ähnlich).  | `document.getElementsByName("username")[0]`   |
| `querySelector()`          | Wählt das **erste Element**, das einem **CSS-Selektor** entspricht.              | `document.querySelector(".karte")`            |
| `querySelectorAll()`       | Wählt **alle Elemente**, die einem **CSS-Selektor** entsprechen (Array-ähnlich). | `document.querySelectorAll("p")`              |

---

## 3. Bearbeiten, Erstellen & Traversieren

👉 Nachdem man ein Element ausgewählt hat, kann man **Inhalte ändern**, **neue Elemente erstellen**, es **stylen** oder im **DOM-Baum navigieren**.

---

### Inhalte & Eigenschaften

| Eigenschaft / Methode              | Beschreibung                                                 | Beispiel                         |
| :--------------------------------- | :----------------------------------------------------------- | :------------------------------- |
| `element.id` / `element.localName` | Gibt die **ID** oder den **Tag-Namen** zurück.               | `console.log(div.id)`            |
| `element.textContent`              | Reiner Text (ohne HTML-Tags). Zum **Lesen oder Setzen**.     | `p.textContent = "Neuer Text";`  |
| `element.innerHTML`                | Gibt den **kompletten HTML-Inhalt** zurück oder ersetzt ihn. | `div.innerHTML = "<b>Fett</b>";` |
| `element.nodeValue`                | Inhalt eines Textknotens.                                    | `text.nodeValue = "Hallo";`      |
| `element.style.color`              | Ändert Inline-CSS eines Elements.                            | `p.style.color = "red";`         |

---

### Knoten & Attribute

| Methode / Eigenschaft | Beschreibung                                                | Beispiel                                            |
| :-------------------- | :---------------------------------------------------------- | :-------------------------------------------------- |
| `createTextNode()`    | Erstellt einen neuen Textknoten.                            | `let text = document.createTextNode("Hallo Welt");` |
| `createElement()`     | Erstellt ein neues HTML-Element.                            | `let li = document.createElement("li");`            |
| `createAttribute()`   | Erstellt ein Attribut-Objekt.                               | `let attr = document.createAttribute("class");`     |
| `setAttribute()`      | Fügt einem Element ein Attribut hinzu oder überschreibt es. | `div.setAttribute("id", "box");`                    |
| `appendChild()`       | Hängt ein neues Kind-Element an.                            | `ul.appendChild(li);`                               |
| `insertBefore()`      | Fügt ein Element **vor** einem anderen ein.                 | `ul.insertBefore(li, ul.firstChild);`               |
| `replaceChild()`      | Ersetzt ein bestehendes Kindelement.                        | `ul.replaceChild(newLi, oldLi);`                    |
| `remove()`            | Entfernt ein Element direkt.                                | `div.remove();`                                     |
| `removeChild()`       | Entfernt ein Kindelement vom Elternknoten.                  | `ul.removeChild(li);`                               |

---

### Traversieren (durch den DOM-Baum bewegen)

| Eigenschaft / Methode                           | Beschreibung                                  | Beispiel                              |
| :---------------------------------------------- | :-------------------------------------------- | :------------------------------------ |
| `parentNode`                                    | Gibt das **Elternelement** zurück.            | `console.log(p.parentNode);`          |
| `children`                                      | Alle direkten Kindelemente (HTMLCollection).  | `console.log(div.children);`          |
| `childNodes`                                    | Alle Knoten (inkl. Text/Kommentare).          | `console.log(div.childNodes);`        |
| `firstChild` / `lastChild`                      | Erstes oder letztes Kindelement.              | `console.log(ul.firstChild);`         |
| `nextElementSibling` / `previousElementSibling` | Nächstes oder vorheriges Geschwister-Element. | `console.log(li.nextElementSibling);` |

---

### Erstellen & Hinzufügen – Ablauf

1. **Element erstellen**

   ```js
   let newDiv = document.createElement("div");
   ```

2. **Inhalt hinzufügen**

   ```js
   newDiv.innerHTML = "Neue Inhalte";
   ```

3. **In DOM einfügen**

   ```js
   parentElement.appendChild(newDiv);
   ```

---

### Beispiel: Neues Element + Styling

```js
let newDiv = document.createElement("div");
newDiv.style.width = "300px";
newDiv.style.padding = "10px";
newDiv.style.border = "1px solid #666";
newDiv.style.backgroundColor = "#ccc";
document.body.append(newDiv);

let msg1 = document.createElement("div");
msg1.textContent = "Hallo mein Name ist Hase";
newDiv.appendChild(msg1);

let msg2 = document.createElement("div");
msg2.textContent = "Ich weiß von nichts";
newDiv.appendmsg2);
```

---

## ⚠️ Wichtiger Hinweis (Bun/Node.js)

Das globale Objekt **`document`** steht nur im **Browser** zur Verfügung. Wenn Sie JavaScript in einer Server-Laufzeitumgebung wie **Node.js** oder **Bun** ausführen, ist es **nicht definiert** und führt zu einem Fehler. DOM-Manipulation muss immer im Kontext einer geladenen HTML-Seite erfolgen.

## Aufgabe

- [251006-uib-2-json-dom](https://classroom.github.com/a/SRqzFosY)

## Referenz

- [JavaScript DOM CHEAT SHEET](https://assets-global.website-files.com/60798d9b0b61160814b3d8c3/62adbdc59e3a4d7325e885b7_JavaScript%20DOM.pdf)
- [Step-by-Step Guide to JavaScript DOM Manipulation](https://javascript.plainenglish.io/step-by-step-guide-to-javascript-dom-manipulation-55b334c0c26b)
- [DOM Manipulation](https://developer.mozilla.org/de/docs/Web/API/Document_Object_Model/Introduction)
- [MDN - DOM](https://developer.mozilla.org/de/docs/Web/API/Document_Object_Model)
- [Was ist der HTML DOM? Warum ist das Thema Wichtig? [Tutorial]](https://www.youtube.com/watch?v=djRV-fgHKAE)
