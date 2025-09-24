## Typescript

### **Node.js mit Typescript/JavaScript**

- Wir werden unser Projekt mit Typescript/JavaScript erstellen, aus den folgenden Gründen:

  - Wir haben bereits mit Javascript gearbeitet ✅
  - Wir kennen bereits **_Node.js_** ✅
  - wir möchten bei unserem Ökosystem (Javascript/TS, Frameworks)bleiben.
  - Javascript/TypeScrip arbeitet mit **_HTML_** und **_CSS_** Hand und Hand

- **Warum Node.js mit TypeScript?**

  - **_TS_** bietet Sicherheit und Klarheit durch statischen Typen
  - Unser Code wird dadurch strukturierter, wartbar und weniger fehleranfällig
  - **_TS_** wird in JavaScript transpiliert, damit der Code im Web bzw. Node.js ausgeführt werden kann.
  - **_Node.js_** unterstützt JavaScript, denn **_JS_** ist sehr weit verbreitet im **Web-Browser**
  - **_Node.js_** ist schnell und leichtgewichtigt

### **Typescript installieren**

Bevor wir ein Projekt mit Typescript erstellen, ist es sinnvoll ein Setup dafür einzurichten, um effiziente zu arbeiten.

Folge folgenden Schritten:

### 1. Installiere `package/modules/frameworks`

1. Zuerst müssen wir folgende Packten/Module installieren:

```bash
 npm init -y                           # Grundkonfiguration fürs Projekt
 npm install --save-dev typescript     # Typescript installieren
 npm install --save-dev ts-node        # Typedefinitionen für Node.js
 npm install --save-dev @types/node    # Typedefinitionen für Node.js
 npm install --save-dev concurrently   # Um zwei Prozesse gleichzeitig zu starten

```

**Shortcut command**

```bash
npm init -y
npm install --save-dev typescript ts-node @types/node  concurrently # nur für die Entwicklung
npm install -D typescript ts-node @types/node  concurrently         # Kürzere Befehle
```

### 2. Initializiere dein Typescript

1. Um die Grundkonfiguration vom Typescript zu initialisieren, führen wir folgenden Befehl am Terminal.

   ```bash
   npx tsc --init  # npx:= Node package Running
   ```

2. Dann können wir unsere Datei `tsconfig.json`anpassen, um den TypeScript-Compiler richtig zu konfigurieren.

```json
{
  "compilerOptions": {
    "target": "ESNext",
    "module": "ESNext",
    "moduleResolution": "node",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "resolveJsonModule": true
  },
  "include": ["src/**/*", "types.ts"]
}
```

### 3. Erstelle das Ordner **`src`** und die Datei `index.ts`

1. Erstelle einen Ordner Namens **src** und darin eine Datei Namens `index.ts`.

   ```bash
    mkdir src
    touch src/index.ts
   ```

2. Füge in der Datei `package.json` folgende Zeilen ein.

   ```json
   "type":"module",
   "scripts": {
       "build": "tsc ",
       "watch": "tsc --watch",
       "start": "node --watch dist/index.js",
       "dev": "concurrently \"npm run watch\" \"npm run start\""
   }
   ```

**Beschreibung**

| **Befehl**      | **Erklärung**                                                 |
| --------------- | ------------------------------------------------------------- |
| `npm run build` | Kompiliert TypeScript einmal und übesetzt zu `.js`.           |
| `npm run watch` | beobachtet `*.ts` Dateien und kompiliert live zu `.js`.       |
| `npm run start` | Startet Node-Server mit **_--watch_** Modus beobachtet `.js`. |
| `npm run dev`   | Startet beides gleichzeitigt.                                 |

### 4. Projektstruktur

```bash
  /root                     # Hauptverzeichnis
  │
  ├── /src                  # Ordner für das Projekt
  │   └── index.ts          # Startdatei für das Projekt
  │
  ├── /dist                 # Ordner für JS-Dateien (automatisch von TypeScript erstellt)
  │   └── index.js          # Kompilierte Startdatei (JS)
  │
  ├── package.json          # Projekt- und Skriptdefinitionen
  │
  └── tsconfig.json         # TypeScript-Konfiguration

```

**Viel Spaß**
