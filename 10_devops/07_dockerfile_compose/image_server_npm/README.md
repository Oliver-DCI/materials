# 🚀 Dokumentation: Express Server mit Docker & TypeScript

Diese Anleitung beschreibt den Workflow, um die Anwendung lokal zu testen und anschließend in einen Docker-Container zu verpacken.

### 1. Lokal testen (Entwicklung)

Bevor wir ein Image bauen, stellen wir sicher, dass der Code fehlerfrei kompiliert und läuft.

- **Kompilieren:**

  ```bash
  npx tsc
  ```

  _Was passiert hier?_ Der TypeScript-Compiler (`tsc`) liest deine `tsconfig.json`, nimmt die Dateien aus dem `src`-Ordner und wandelt sie in Browser/Node-lesbares JavaScript im `dist`-Ordner um.

- **Lokal starten:**
  ```bash
  node dist/index.js
  ```
  _Was passiert hier?_ Wir starten die frisch erstellte JavaScript-Datei direkt mit Node.js.

---

### 2. Docker-Image erstellen

Wenn der lokale Test erfolgreich war, frieren wir diesen Zustand in einem Image ein.

- **Docker Image bauen:**
  ```bash
  docker build -t my-express-server .
  ```
  _Erklärung:_ Das `-t` steht für **Tag** (Name des Images). Der Punkt `.` am Ende ist extrem wichtig – er sagt Docker, dass das `Dockerfile` im aktuellen Verzeichnis liegt.

---

### 3. Container verwalten

Ein Image ist wie ein Rezept, der Container ist das fertige Gericht, das serviert wird.

- **Container starten:**

  ```bash
  docker run -d -p 3000:3000 --name server my-express-server
  ```

  - `-d`: **Detached Mode** (läuft im Hintergrund, damit dein Terminal frei bleibt).
  - `-p 3000:3000`: Leitet den Port 3000 deines PCs an den Port 3000 im Container weiter.
  - `--name server`: Gibt deinem Container einen lesbaren Namen statt einer kryptischen ID.

- **Logs prüfen:**
  ```bash
  docker logs server
  ```
  _Wichtig:_ Hier siehst du Fehlermeldungen oder die Bestätigung "Server läuft auf Port 3000".

---

### 4. Im Browser testen

Öffne deinen bevorzugten Browser und rufe die folgende Adresse auf:

**URL:** [http://localhost:3000/](http://localhost:3000/)

---

### Nützliche Zusatzbefehle (für später)

| Befehl                | Beschreibung                                                |
| :-------------------- | :---------------------------------------------------------- |
| `docker ps`           | Zeigt alle aktuell laufenden Container an.                  |
| `docker stop server`  | Stoppt den laufenden Server.                                |
| `docker rm -f server` | Löscht den Container komplett (um ihn z.B. neu zu starten). |
| `docker images`       | Zeigt alle lokal gespeicherten Images an.                   |

**Tipp:** Wenn du Änderungen an deinem TypeScript-Code machst, musst du den Container löschen, das Image neu bauen (`docker build`) und den Container wieder starten, damit die Änderungen sichtbar werden.
