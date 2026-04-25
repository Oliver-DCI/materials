# Dockerfile & Docker-compose mit Bun & TypeScript

![alt text](./assesst/dockerfile_image_container.png)

## Motivation: Vom Konsumenten zum Schöpfer

Bisher haben wir fertige Images (wie `mongo`) aus dem Netz gezogen und gestartet. Aber wie kommt **dein** eigener TypeScript-Code sicher in einen Container?

**Das Ziel von heute:**

- Wir bauen unsere eigenen Docker Images. Dadurch wird dein Projekt vollständig unabhängig von lokalen Installationen. „Es läuft auf meinem Rechner“ gehört der Vergangenheit an – wenn es im Container läuft, läuft es überall.

- Wir verbinden Container miteinander – am Beispiel eines Servers mit PostgreSQL und Prisma. So verstehen wir, wie Services in Docker miteinander kommunizieren.

---

## 1. Das Dockerfile: Deine Bauanleitung 📄

Ein `Dockerfile` ist das **Rezept** für dein Image. Da wir **Bun** nutzen, ist dieses Rezept besonders effizient, weil Bun TypeScript nativ versteht und keinen extra Kompilierungsschritt (wie `tsc`) benötigt.

### 1.1 Die wichtigsten Befehle (Die Zutaten):

- **`FROM oven/bun:alpine`**: Das Fundament. Wir nutzen die Alpine-Version, weil sie extrem klein, schnell und sicher ist.
- **`WORKDIR /app`**: Legt fest, wo im Container gearbeitet wird. Alle folgenden Befehle beziehen sich auf diesen Ordner.
- **`COPY package.json bun.lockb ./`**: Wir kopieren zuerst nur die Abhängigkeitslisten. Das ist ein Profitrick: Docker speichert diesen Schritt (Caching). Wenn du nur deinen Code änderst, muss Docker nicht jedes Mal alle Pakete neu installieren.
- **`RUN bun install`**: Installiert deine Pakete blitzschnell direkt im Container.
- **`COPY . .`**: Kopiert nun den restlichen Quellcode (deinen `src`-Ordner etc.) in den Container.
- **`EXPOSE 3000`**: Das ist wie ein Hinweisschild. Es sagt Docker und anderen Entwicklern: „Dieser Dienst möchte auf Port 3000 kommunizieren.“
- **`CMD ["bun", "run", "src/index.ts"]`**: Der finale Startbefehl. Er wird erst ausgeführt, wenn der Container wirklich gestartet wird (nicht schon beim Bauen).

---

```dockerfile
# Basis-Image(Node.js)
# 1. (Basis-Layer: Bun ist schon installiert)
FROM oven/bun:alpine
# Arbeitsordner im Container
WORKDIR /app
# Dateien Kopieren,
# 2. (Layer mit allen installierten node_modules)
COPY package.json bun.lock ./

# Befehle beim Build,
# 3. Layer mit allen installierten node_modules
RUN bun install

# 4. Layer mit deinem Code aus src/index.ts wird neue erstellt.
COPY . .
# Port dokumentieren
EXPOSE 3000
# Startbefehl
CMD ["bun", "run", "src/index.ts"]
```

Im Projektordner

```bash
# docker starten
docker systemctl start docker
# todo-app ist Name deinens Iamges
docker build -t my-server .
```

### 1.2 Die "Magischen Befehle"

| Befehl                            | Was passiert?                                      |
| :-------------------------------- | :------------------------------------------------- |
| **`docker build -t meine-app .`** | Baut dein Image (deine Anleitung wird ausgeführt). |

### Profi-Wissen: Layer-Caching

Docker speichert jeden Schritt zwischen. Wenn du nur Code änderst, sollen nicht alle Pakete neu installiert werden.

**Die goldene Reihenfolge im Dockerfile:**

1. `COPY package.json bun.lock ./` (Zuerst nur die Listen)
2. `RUN bun install` (Pakete installieren & im Cache speichern)
3. `COPY . .` (Erst jetzt den restlichen Code kopieren)
   _Ergebnis: Ein Re-Build dauert Sekunden statt Minuten._

**Zusammenfassend:**

- **Layer** sind die Bausteine deines Images.

- **Caching** sorgt dafür, dass nur das gebaut wird, was sich wirklich geändert hat.

- **Die Reihenfolge** im Dockerfile entscheidet darüber, wie schnell dein Workflow ist.

---

### Deine eigene Image bauen

Im Projektordner

```bash
# docker starten
docker systemctl start docker
# todo-app ist Name deinens Iamges
docker build -t my-server .
```

### Container starten

```bash
docker run -d \
  --name todo-container \
  -p 3000:3000 \
  todo-app
```

## 2. Docker Compose: Der Dirigent des Orchesters 🎼

Ein modernes Projekt braucht Harmonie zwischen Backend und Datenbank. **Docker Compose** ist der Dirigent, der alle Services gleichzeitig startet und miteinander verbindet.

---

![Text](./assesst/docker_file_compose.png)

---

### Warum `docker-compose.yml`?

Statt drei Terminals mit langen Befehlen offen zu haben, nutzen wir eine einzige Konfigurationsdatei.

Mit nur einem Befehl:

```bash
docker compose up --build
```

### 2.1 Die wichtigsten Bausteine

- **Services**: Definiert deine Apps (z.B. `backend`, `db`).
- **Networks**: Docker erstellt ein unsichtbares Netz. Das Backend erreicht die DB einfach über den Namen `db`. Keine komplizierten IP-Adressen!

Docker erstellt automatisch ein internes Netzwerk zwischen den Containern.

Das bedeutet:

Das Backend kann die Datenbank direkt über ihren Service-Namen erreichen — ganz ohne IP-Adressen.

```bash
192.168.1.77
```

Sondern einfach:

```bash
db
```

- **Volumes**: Das "Langzeitgedächtnis". Wenn ein Container gelöscht wird, bleiben deine Daten (z.B. deine Todos in der DB) auf deiner Festplatte sicher.

- Ohne Volumes wäre beim Löschen des Containers alles weg.
- Mit Volumes bleiben die Daten sicher gespeichert.

**Netzwerk-Tipp: Kommunikation der Container**
Innerhalb von Docker Compose nutzt ihr niemals localhost für die Verbindung zwischen Containern.

- **Verbindungs-String im Code:** `const url = "mongodb://db:27017"`;
- (Wobei db der Name ist, den ihr in der `docker-compose.yml` vergeben habt)

---

### 2.2 Die "Magischen Befehle"

| Befehl                       | Was passiert?                                                 |
| :--------------------------- | :------------------------------------------------------------ |
| **`docker-compose up -d`**   | "Alle Musiker auf die Bühne!" (Startet alles im Hintergrund). |
| **`docker-compose logs -f`** | Live-Ticker: Was sagen meine Apps gerade?                     |
| **`docker-compose down`**    | "Vorhang zu!" (Stoppt und räumt alles sauber auf).            |

---

### 2.3 Docker Compose (App + DB)

---

```yml
version: "3.8"

services:
  # API Service (Bun + Express + TypeScript)
  api:
    # Baut das Image aus dem Dockerfile im aktuellen Ordner
    build: .

    # Fester Container-Name
    container_name: bun-api

    # Port-Mapping:
    # localhost:3000 → Container Port 3000
    ports:
      - "3000:3000"

    # Startet mongo zuerst
    # Wichtig: garantiert nicht, dass Mongo schon vollständig bereit ist
    depends_on:
      - mongo

    # Environment Variable für MongoDB Verbindung
    # WICHTIG:
    # nicht localhost verwenden,
    # sondern den Service-Namen "mongo"
    environment:
      MONGO_URL: mongodb://mongo:27017/todos

    # Volumes für Development
    volumes:
      # Lokaler Projektordner → Container /app
      # Änderungen werden sofort synchronisiert
      - .:/app

      # Verhindert Probleme mit lokalen node_modules
      # Container nutzt seine eigenen Dependencies
      - /app/node_modules

  # MongoDB Service
  mongo:
    # Offizielles MongoDB Image von Docker Hub
    image: mongo

    # Fester Container-Name
    container_name: mongo-db

    # Port-Mapping:
    # localhost:27017 → MongoDB Container
    ports:
      - "27017:27017"

    # Persistente Daten speichern
    # Daten bleiben auch nach Container-Neustart erhalten
    volumes:
      - mongo_data:/data/db

# Named Volume für MongoDB Daten
volumes:
  mongo_data:
```

> **Wichtige Empfehlung: `.dockerignore` niemals vergessen**

Das Docker Image wird gebaut — aber unnötig langsam, groß und chaotisch.
Ertelle eine Datei `.dockerignore` und darin folgenden Dateien eintragen:

```bash
node_modules
.git
.env
dockerfile
docker-compose
dist
```

Denn ohne `dockerignore` kopiert Docker beim Build aoft viel zu viele Dateien.

## Merktabelle

| Datei           | Schützt was?   | Warum wichtig?                                                                                                                   |
| --------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `.gitignore`    | Git Repository | Verhindert, dass unnötige Dateien wie `node_modules`, `.env` oder Logs in GitHub hochgeladen werden                              |
| `.dockerignore` | Docker Image   | Verhindert, dass unnötige Dateien beim Docker Build ins Image kopiert werden — das macht Builds schneller, sicherer und sauberer |

✅ Beides ist Pflicht.

### Repository für die Übung (`docker build -t` Images erstellen)

- [docker_my_images-bun](https://github.com/dci-fw-tz-025-d01/docker_my_images)

- [docker_my_images-npm](https://github.com/dci-fw-tz-025-d01/docker_my_images_npm)

### Repository für Übung (`docker-compose` erstellen)
