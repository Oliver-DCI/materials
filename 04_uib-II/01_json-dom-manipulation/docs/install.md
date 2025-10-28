# 🚀 DOM-Demos mit Bun und TypeScript

Dieses Projekt demonstriert, wie man moderne JavaScript/TypeScript-Funktionen (mit **Bun** kompiliert) verwendet, um das **Document Object Model (DOM)** zu manipulieren, wobei der Code im Browser ausgeführt wird.

## ⚙️ 1. Installation und Setup

1.  **Bun installieren:** Stellen Sie sicher, dass Bun auf Ihrem System installiert ist.

    ```bash
    curl -fsSL https://bun.sh/install | bash
    ```

2.  **Projektinitialisierung:** Erstellen Sie die `package.json` und installieren Sie eventuelle Abhängigkeiten (für dieses Beispiel nicht nötig, aber gute Praxis).

    ```bash
    bun init -y
    ```

3.  **Projektstruktur erstellen:**

    - Erstellen Sie die Haupt-Codedatei: `index.ts`
    - Erstellen Sie die Haupt-HTML-Datei: `index.html`

## 🛠️ 2. Konfiguration

### DOM mit ts und bun

Wenn wir wollen eine TS Datei benutzen, um das DOM zu manipulieren, müssen wir die TS Datei in eine JS Datei umwandeln und in Browser lesen. Das können wir mit tsc macchen oder wenn wir Bun benutzen, können wir das mit bun machen.

### `package.json` anpassen

Fügen Sie das `dev`-Skript hinzu, damit Bun Ihre TypeScript-Datei bei jeder Änderung automatisch kompiliert und das Ergebnis in den Ordner `dist` legt.

```json
{
  "scripts": {
    "dev": "bun build --watch index.ts --outdir dist"
  }
}
```

### `index.html` (Die Browser)

Diese Datei enthält das HTML-Markup, das Sie mit dem DOM-Code manipulieren möchten, und bindet das von Bun erzeugte Skript ein.

```html
<script src="./dist/index.js"></script>
```

Diese Link ist die Script, um Tailwind CSS zu zum Zwecktest _(Nicht für die Produktion)_ zu verwenden.

```html
<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
```

**Dast ist unsere Demo `index.html` für unseren Test**

```html
<!DOCTYPE html>
<html lang="de">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Bun DOM Demo</title>
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
  </head>
  <body>
    <div id="container">
      <h1>Hier beginnt die DOM-Traversierung</h1>
      <ul id="main-list">
        <li class="list-item">Element 1</li>
        <li class="list-item">Element 2</li>
      </ul>
    </div>

    <script src="./dist/index.js"></script>
  </body>
</html>
```

**Wichtig:** Der Pfad zum kompilierten Skript muss korrekt sein\!

## 🏃 3. Ausführung des Projekts

1.  **Build-Prozess starten:**
    Öffnen Sie Ihr Terminal im Projektordner und starten Sie den Watch-Modus von Bun. Dieser Prozess muss während der Entwicklung **weiterlaufen**.

    ```bash
    bun dev
    ```

2.  **Im Browser öffnen:**
    Da `bun dev` keinen eigenen Server startet, müssen Sie einen anderen Weg wählen, um die `index.html` zu öffnen und Ihren Code im Browser auszuführen:

    - **Empfohlen (VS Code):** Installieren Sie die Erweiterung **"Live Server"**. Klicken Sie mit der rechten Maustaste auf `index.html` und wählen Sie **"Open with Live Server"**.
    - **Alternative:** Ziehen Sie die Datei `index.html` direkt in ein Browserfenster.

## 4. Die TypeScript-Regeln (Sichere Auswahl) 🔎

**TypeScript ist strenger als reines JavaScript**.

**Null-Prüfung (Type Narrowing)**.
Wenn du ein Element über ID oder Selektor auswähst, weiß TypeScript nicht, ob das Element im HTML existiert. Daher liefert es immer den **`Typ`** `Element | null`.  
gt mit typischen Fällen:

## Sichere DOM-Manipulation mit TypeScript

**Achte darauf, dass du immer prüfst, ob das Element gefunden wurde, bevor du es manipulierst.**

## Sichere DOM-Manipulation mit TypeScript (einfache Beispiele)

| ❌ Falsch (Fehler möglich)                                                     | ✅ Richtig (sicher & TS-konform)                                                                                 |     |
| ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- | --- |
| `document.getElementById("titel").textContent = "Hallo";`                      | `ts const el = document.getElementById("titel"); if (el) { el.textContent = "Hallo"; } `                         |     |
| `document.querySelector("p").style.color = "red";`                             | `ts const p = document.querySelector("p"); if (p) { p.style.color = "red"; } `                                   |     |
| `document.getElementById("btn").addEventListener("click", () => alert("Hi"));` | `ts const btn = document.getElementById("btn"); if (btn) { btn.addEventListener("click", () => alert("Hi")); } ` |

---

👉 Diese Beispiele zeigen die häufigsten Fälle:

- **Text ändern** 📝
- **Farbe setzen** 🎨
- **Button-Klick abfangen** 🔘
- **Link-Adresse ändern** 🔗

## Referenz

- [Bun](https://bun.sh/)
- [What is Bun?](https://bun.com/docs)
- [avaScript-Entwicklung auf Turbo: Ein Blick auf Bun und seine Innovationen](https://b-nova.com/home/content/bun-and-its-innovations/)
