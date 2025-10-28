# NPM (Node Package Manager)

## 📦 Paketmanager: Dein persönlicher Software-Assistent

Stell dir vor, du bist Koch und benötigst für ein neues Gericht Dutzende von seltenen Gewürzen. Du könntest jedes Gewürz einzeln in einem anderen Laden suchen, oder du gehst zu einem spezialisierten Gewürzgroßhändler, der alles auf Lager hat.

Genau das tun **Paketmanager** für Softwareentwickler und Systemadministratoren. Sie sind Tools, die den gesamten Prozess des Findens, Herunterladens, Installierens, Aktualisierens und Löschens von Software-Paketen automatisieren. Das spart enorm Zeit, reduziert Fehler und hält Projekte organisiert.

### Ein Beispiel: APT unter Ubuntu

Unter **Ubuntu** (einer populären Linux-Distribution) heißt der Standard-Paketmanager **APT (Advanced Package Tool)**. Er verwaltet systemweite Software.

- **Software suchen:** Möchtest du zum Beispiel den Texteditor `nano` installieren, suchst du ihn in den zentralen Repositories:
  ```bash
  apt search nano
  ```
- **Software installieren:** Um ihn zu installieren, verwendest du `apt install`. Das System kümmert sich um alle Abhängigkeiten, die `nano` benötigt:

  ```bash
  sudo apt install nano
  ```

Das `sudo` ist notwendig, da du systemweite Änderungen vornimmst.

### Der Unterschied zu npm

APT ist für **Systemsoftware** gedacht, die von vielen Programmen auf deinem Computer genutzt wird. **npm** hingegen ist speziell für **JavaScript-Pakete**, die du in deinen Projekten verwendest.

- **npm:** Installiert Pakete **lokal** in deinem Projekt (im `node_modules`-Ordner).
- **APT:** Installiert Pakete **global** auf deinem System.

---

### 🎯 Lernziele für diese Lektion:

- Ein npm-Projekt initialisieren.
- Mehrere Pakete installieren.
- Beide Pakete in einem Skript nutzen, um ein interaktives Ergebnis zu erzeugen.

## Node.js - NPM

**NPM** (Node Package Manager) ist der Standard-Paketmanager für die JavaScript-Laufzeitumgebung **Node.js**. Sein Hauptzweck ist es, Entwicklern die Verwaltung von **Projektabhängigkeiten** (externe Bibliotheken), Skripten und anderen Tools zu erleichtern. Kurz gesagt, er macht es möglich, den Code anderer Entwickler in deinen eigenen Projekten zu verwenden, ohne alles selbst schreiben zu müssen. Das spart enorm Zeit und Mühe.

---

### Erste Schritte mit NPM

#### **1. Welche Version hat dein `npm`?**

Um zu prüfen, welche Version von NPM auf deinem System installiert ist, führe den folgenden Befehl im Terminal aus:

```bash
npm --version
```

Dieser Befehl gibt die aktuelle Version aus, z. B. `10.9.2`.

#### **2. Wie kann man `npm` aktualisieren?**

Es ist wichtig, `npm` auf dem neuesten Stand zu halten, um von den neuesten Funktionen und Sicherheitsupdates zu profitieren. Der Befehl hierfür ist plattformübergreifend.

```bash
npm install -g npm@latest  # MacOS
sudo npm install -g npm@latest # LInux
```

Der Parameter `-g` steht für **"global"**. Dies bedeutet, dass NPM sich selbst systemweit aktualisiert, nicht nur in einem einzelnen Projekt. Unter Linux benötigst du **Administratorrechte (`sudo`)**, um eine globale Installation durchzuführen, da dabei Systemdateien verändert werden.

---

## 🎨 Die bunte Welt der npm-Pakete

Wir werden jetzt zwei unterhaltsame npm-Pakete installieren und in einem Live-Coding-Beispiel verwenden: **`picocolors`** und **`faker`**.

### 🛠️ Hands-on: Ein bunter Benutzergenerator

#### **Schritt 1: Projekt initialisieren**

Öffne dein Terminal und erstelle einen neuen, leeren Ordner für dieses Projekt. Wechsle in diesen Ordner und führe den folgenden Befehl aus:

```bash
npm init -y
```

Dieser Befehl erstellt die Datei `package.json`, die Informationen über dein Projekt speichert.

#### ** Schritt 2. Skripte einstellen und ESM verwenden**

In der package.json-Datei deines Projekts definierst du Konfigurationen und Skripte.

**_1. `"type": "module"`:_** Diese Zeile ist entscheidend, um ESM (ECMAScript Modules) zu aktivieren. Dies erlaubt dir, moderne import- und export-Anweisungen in deinen JavaScript-Dateien zu verwenden, anstatt des älteren require()-Systems.

**_2. `"start"`:_** Dies ist ein gängiger Name für ein Skript, das dein Hauptprogramm startet. Du kannst aber auch eigene Namen wählen.

```json
{
  "type": "module",

  "skripts": {
    "start": "node --watch app.js"
  }
}
```

#### **Schritt 3: Pakete installieren** `npm install <Paketname>`

Jetzt installieren wir beide Pakete mit einem einzigen Befehl.

```bash
npm install picocolors @faker-js/faker
```

Nachdem du den Befehl ausgeführt hast, wirst du sehen, wie der Ordner `node_modules` und die Datei `package-lock.json` in deinem Projekt auftauchen. `node_modules` ist dein lokaler Speicherort für die installierten Pakete.

#### **Schritt 4: Scripte ausführen**

```bash
npm run start
```

#### **Schritt 5: Verwenden des NPM-Pakets im Projekt**

```js
// Importiere beide Pakete
import { faker } from "@faker-js/faker";
import pico from "picocolors";
```

## Referenz

- [JavaScript Roadmap](https://roadmap.sh/javascript)
- [faker](https://www.npmjs.com/package/@faker-js/faker)

## Aufgabe

[250918-prb-npm-package-use](https://classroom.github.com/a/VaS8VvJd)
