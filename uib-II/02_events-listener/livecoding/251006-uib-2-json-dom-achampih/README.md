## 🚀 Datenverwaltung und DOM-Generierung mit TypeScript

## 1. Phase: Das Fundament (HTML & CSS/Tailwind)

### 1.1 ⚙️ Vorbereitung: HTML-Setup

1.  **Basisstruktur:** Erstelle die `index.html` mit den nötigen Containern.
2.  **Zentrierter Hauptcontainer:** Der `<body>` sollte einen Haupt-Container (`<main>` oder `<div>`) erhalten, der folgende Eigenschaften für **responsives Layout** aufweist:
    - **Horizontale Zentrierung:** Verwende die Tailwind-Klasse **`mx-auto`** (Margin Horizontal Auto), um den Container im Browser mittig auszurichten.
    - **Maximale Breite:** Begrenze die Breite mit **`max-w-4xl`** (Maximum Width 4x Large). Dies stellt sicher, dass der Inhalt auf sehr großen Bildschirmen nicht unleserlich breit wird und bleibt auf kleineren Bildschirmen 100% responsive.
3.  **Statische Elemente:** Füge eine statische `<header>`-Sektion mit einem Haupttitel (`<h1>` z.B. "Mein digitaler Obstkorb") und einer kurzen Erklärung hinzu.
4.  **Leerer Ankerpunkt:** Füge ein leeres `<div>` oder `<ul>` Element mit der **ID `product-list`** ein. Dies ist der "Ankerpunkt" (der "Container") in das DOM, an dem der dynamisch erstellte Inhalt mit JavaScript eingefügt wird.

### 1.2 Scripts verlinken

Stellt sicher, dass deine **`index.html`** die notwendigen Skripte korrekt im <head> und <body> eingebunden hat, damit wir **Tailwind CSS (für das Styling)** und euer kompiliertes TypeScript-Code-Bundle (**`index.js`**) nutzen können.

```html
<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
<script src="./dist/index.js"></script>
```

---

### 2. 📁 Phase: Datenimport, Typisierung (Interface) und Array-Speicherung (TypeScript & DOM)

Die Aufgabe besteht darin, die Daten aus der externen Datei zu importieren, deren Struktur durch ein Interface festzulegen und sie anschließend in einem explizit typisierten const-Array zu speichern.

- Teste deine Daten, ob sie geladen sind, dies kannst du in der console deiner Browser (`console`)feststellen oder
  wenn du einer Variable in der `console.log(...)` ausführst.

```bash
bun i # aktualisiert die Abhängigkeit deiner Modulen
bun dev # starte deine Script
```

#### 2.1 Definiere das TypeScript-Interface

Zuerst muss der exakte **Typ** der Datenobjekte definiert werden, die importiert und verarbeitet werden sollen. Dies geschieht mithilfe eines **TypeScript Interfaces**.

- **1. Aufgabe** Importiere die Daten aus dem `data.json`-File in deinem Data-Ordner. Da es sich um eine JSON-Datei handelt, benötigst du den korrekten Import-Mechanismu.

- **2. Aufgabe:** Definiere ein `interface` (z.B. `Fruit`), das die geforderten Eigenschaften für jedes Objekt im Datensatz festlegt.

- **3. Aufgabe** Speichere die importierten Daten in einem explizit typisierten const-Array (z.B. fruitData). Der Array-Typ muss das Interface `Fruit` verwenden (z.B. `const fruitData: fruit[] = ...`).

### 3.🖼️ Phase Die Generator-Funktion (Die Rendering-Logik)

- **Zweck:** Diese Funktion übersetzt (rendert) die reinen Daten aus dem Array in sichtbare HTML-Elemente im Browser.

- **Deine Aufgabe:** Schreibe eine Funktion (z.B. `renderFruit`), die das **`fruitData`**-Array mit **`forEach`** oder **`map`** durchläuft. Für jedes Objekt im Array muss die Funktion:

  - **Elementerstellung:** Ein neues Listenelement (`<li>`) erstellen (`document.createElement('li')`).
  - **Daten-Einfügung:** Den **`name`** des Produkts als **`textContent`** des neuen `<li>` setzen.
  - **Styling-Anwendung:** Die **`colorClass`** (z.B. `'bg-red-500'`) als Tailwind-Klasse zum `<li>` zuweisen (`classList.add`).
  - **Zusammenfügen:** Das vollständig erstellte und gestylte `<li>`-Element an das **Ankerpunkt-Element** (die leere `<ul>` mit der ID `product-list`) anhängen (`appendChild`).

  👉 **Hinweis:** Nutze **`document.getElementById()`** und die **Null-Prüfung (`if`)** für den Ankerpunkt, um sauberen TypeScript-Code zu gewährleisten.

---

## 4. 🪧 Phase: Interaktion und Styling (DOM & Tailwind)

1.  **Traversierung und Daten-Anzeige:** Erstelle in der Generator-Funktion ein **zweites, verschachteltes Element** (`<span>`) innerhalb des `<li>`. Füge die **`stock`**-Anzahl in diesen `<span>` ein und style ihn als kleine, hervorgehobene **"Plakette"** (`rounded-full`, `bg-white`).
2.  **Element-Styling:** Style jedes `<li>`-Element so, dass es:
    - **Runde Ecken** hat (`rounded-lg`).
    - Ein **Padding** hat, um es vom Rand abzuheben.

---

### Visualisierungshinwesie

So könnte die finale, dynamisch generierte Lösung im Browser aussehen. Die Elemente (Name,usw.) werden direkt aus dem fruitData Array generiert:

![Muster](./assets/solver-img.png)

### **👨🏻‍💻VielSpaß beim Coden 😎**
