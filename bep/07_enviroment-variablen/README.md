# Umgebungsvariable

**Ziele**

- Umgehen mit Umgebungsvariablen: `process.env` bzw. `Bun.env`
- Umgebungsvariablen laden und einlesen aus der Datei `.env`
- Geheimnisse halten außerhalb vom **_Git_**

## 1 Umgebungsvariable

### 1\.1 was sind Umgebungsvariablen?

Die Umgebungsvariablen sind sehr praktisch und beliebt für die externe Projektkonfiguration, denn sie
bewahren unsere Konfigurationsgeheimnisse und Konfigurationdaten sowohl für die Producktion als auch für die Entwicklung.  
Außerdem du hast eine Menge Umgebungsvariable in deinem System, die mit hilfe des folgenden Befehls ausgeben lassen kannst.

```ts
// ## server.ts
console.log(process.env);
```

### 1\.2 Wofür Brauchen wir die Umgebungsvariablen?

Umgebungsvariablen dienen dazu, Konfigurationsdaten (wie **Ports** oder **Datenbank-URLs**) sicher vom Code zu trennen, um die Anwendung in verschiedenen Umgebungen (**Entwicklung**, **Produktion**) ohne Codeänderungen betreiben zu können.

- Die Verwendung von Umgebungsvariablen erhöht die Sicherheit und vereinfacht den Konfigurationswechsel zwischen Entwicklungs- und Producktiontest.

- Du kannst zwischen internen und externen Ressourcen umschalten, je nachem, welchem Wert die Umgebungsvariable deiner Anwendung übergibt.

### 1\.3 Wie kann man Sensible Daten lokal speichern?

- Während der Backend-Entwicklung müssen wir unsere sensible Daten nicht preisgeben.
- In der Regel speichern wir in einer Datei namens `.env` und darin schreiben unsere Daten, die nicht den anderen Entwickler (Externen) bzw. in **_GIT_** teilen möchten. Wir können viele Daten in der `env`-Datei speicher, aber die gängige Daten sind, z.B.:

  - **Datenbak-URLs**
  - **Portnummern**,
  - **Passwörter**
  - **API-URLs**
  - **Private Schlüssel**
  - **Domainname**

- In einem TypeScript-Projekt sind Umgebungsvariablen für die Verwaltung projektspezifischer Einstellungen und sensibler Daten unerlässlich.

- Umgebungsvariablen sind Schlüssel-Wert-Paare, die außerhalb Ihres Anwendungscodes gespeichert werden und das Anwendungsverhalten konfigurieren.

  ```bash
  # ./.env

  PORT=3000.                      # Die Konfiguration (Portnummer) für den Server.
  DATEN_BANK=12zsg3g33            # Zugangsdaten für eine Datenbank
  PASSWORD_ADMIN=Mein_Kaninchen!  # Zugangsdaten für eine Datenbank
  API_KEY=ICH_GEHE_NACH_HAUSE     # Ein geheimer Schlüssel für den Zugriff auf einen externen Dienst
  ...
  ```

  Die Nutzung einer `.env`-Datei stellt sicher, dass diese Werte vom **Quellcode** getrennt bleiben, was entscheidend für die Sicherheit und das Deployment ist.

### 1\.4 Umgebungsvariablen: Entwicklung vs. Produktion

| Umgebung    | Beschreibung                                                                                | Typische Konfiguration                                     |
| ----------- | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Entwicklung | Lokale Arbeitsumgebung, schnelle Iteration, Fehlerprotokollierung (Debugging) aktiviert. 🧑‍💻 | `NODE_ENV=development, DEBUG=true, PORT=3000`              |
| Produktion  | Live-System, für Endbenutzer zugänglich, auf Stabilität und Performance optimiert.          | `NODE_ENV=production, DEBUG=false, PORT=80 oder 443 (SSL)` |

## 2. Umgebungsvariable verwenden

Für die lokale Entwicklung ist die Verwendung einer `.env`-Datei im Stammverzeichnis deines Projekts der einfachste und gängigste Weg.
**Wichtig:** Stelle sicher, dass du die `.env`-Datei zu deiner `.gitignore` hinzufügst, um zu verhindern, dass vertrauliche Daten **(Secrets)** im Repository gespeichert werden!

### 2\.1 Umgebungsvariablen in Node.js installieren, setzen und einlesen

1. **_Installiere den Modul für eine globale Verwendung_**

   ```bash
    npm install dotenv.
    npm install -D @types/dotenv

   ```

2. **_Erstelle eine Variable `.env` im Root Verzeichnis_ und konfiguriere sie**

Diese Datei `.env` sollte alle erforderlichen Umgebungsvariablen in Schlüssel-Wert-Paaren enthalten.

    ```bash
    touch .env  #oder echo "PORT=3000">.env
    echo "PORT=3003" > .env

    ```

3. **_Importiere und verwende die Umgebungsvariablen_**

   ```ts
   // ## Das ist für NPM
   import dotenv from "dotenv"; //
   dotenv.config(); // ## Diese Funktion liest die Datei `.env`, analisiert den Inhalt.
   const port = process.env.PORT; // ## Hier wird den Inhalt  von der Variable PORT
   ```

### 2\.2 Umgebungsvariablen in Bun setzen und einlesen

**Bun** liest Umgebungsvariablen selber\_\*\* (Keine Moduls installieren)

- Bun lädt automatisch die folgenden `.env` Dateien (in aufsteigender Reihenfolge):

  1.  `.env`
  2.  `.env.production`, `.env.development`, `.env.test`(je nach NODE_ENVWert)
  3.  `.env.local`

1.  **_Erstelle eine Variable `.env` im Root Verzeichnis_**

    ```bash
    echo PORT=3000 >.env
    ```

2.  **_Variablen in deiner Bun-App verwenden_**

    **Bun** lädt die Variablen in der .env-Datei automatisch. Sie greifen im Code über das globale Objekt process.env oder Bun.env darauf zu:

    ```ts
    //src/index.ts
    // ## Deine Variable process.env.MEINE_VARIABLE
    const port = Bun.env.MEINE_VARIABLE; (Alias für process.env)
    import.meta.env.MEINE_VARIABLE(Alias für process.env)
    ```

## 3 Erweiterung der Umgebungsvariablen

### 3\.1 Zusammengesetzer Umgebungsvaribalen

Erstelle eine zusammengesetzte Werte, indem Sie auf zuvor definierte Variablen verweisen.

```bash
PORT=3000
KEY_WETTER_API= "test-my-wetter"
SERVER_URL=http://localhost:${PORT}
```

## TypeScript-Untersstützung

Nutze die Schnittstellenzusammenführung für die automatische Vervollständigung und die Behandlung nicht optionaler Zeichenfolgen.

```json
//## ./config/config.ts oder ./env.d.ts
  declare module "bun" {
  interface Env {
    PORT: string;
  }
}

```

## Umgebungsvariable im Projekt verwenden

```ts
const app = express();
const port = Bun.env.PORT ?? 8080;

...
app.listen(port, ()=>console.log(`I am running in PORT: ${hostname}`) )
```

## Aufgabe

- [251028-bep-env-bun](https://classroom.github.com/a/M6aDunYC)

## Referenz

- [Environment Variables](https://bun.com/docs/runtime/environment-variables)
- [Debugging Bun with the web debugger](https://bun.com/guides/runtime/web-debugger)
- [NPM- dotenv](https://www.npmjs.com/package/dotenv)
- [Process.env](https://nodejs.org/docs/latest/api/process.html#processenv)
- [How to read environment variables from Node.js](https://nodejs.org/en/learn/command-line/how-to-read-environment-variables-from-nodejs)
- [How to ste up TypeScript with Node.js and Express](https://blog.logrocket.com/express-typescript-node/)
- [You DON'T NEED Dotenv to Handle Environment Variables in Node.js Anymore!](https://www.youtube.com/watch?v=T_OlUb5YwaU)
