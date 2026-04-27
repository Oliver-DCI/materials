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

Ein modernes Projekt braucht Harmonie zwischen Backend und Datenbank. **Docker Compose** fungiert als Dirigent: Es orchestriert alle Services, startet sie in der richtigen Reihenfolge und vernetzt sie automatisch.

---

![Text](./assesst/docker_file_compose.png)

---

### Warum nutzne wir `docker-compose.yml`?

Anstatt mehrere Terminals zu öffnen und komplexe `docker run`-Befehle manuell einzutippen, bündeln wir die gesamte Infrastruktur in einer einzigen Konfigurationsdatei.
Mit nur einem Befehl:

**Der "Magic Command":**

Ein einziger Befehl startet dein komplettes System (Datenbank + Backend):

```bash
docker compose up --build
```

(Das Flag --build stellt sicher, dass Code-Änderungen sofort in das Image übernommen werden.)

### 2.1 Die wichtigsten Bausteine

- **Services**: Hier definiert due deine Anwendungen. IN unserem Fall `app` (das Backend) und `db`(Die PostgrestSQL-Datenbank).

- **Volumes (Das "Langzeitgedächtnis"):** Standardmäßig sind Container "vergesslich". Wird ein Datenbank-Container gelöscht, sind die Daten weg. Volumes speichern deine Daten (z. B. deine Todos) sicher auf deiner echten Festplatte.

- **Ohne Volumes:** Datenverlust bei Container-Stopp.
- **Mit Volumes:** Deine Daten überleben Updates und Neustarts.

**Netzwerk-Power: Kommunikation der Container**

Docker Compose erstellt automatisch ein **internes, isoliertes Netzwerk**. Das ist der größte Vorteil für dich als Entwickler:

**So sieht der Vergleich aus:**

- ❌ Falsch (Lokal): `localhost:5432` (funktioniert im Container nicht, da localhost dort der Container selbst ist).

- ✅ Richtig (Docker): `db:5432`

**Praxis-Beispiel (Connection String):**
In deiner App nutzt du den Namen, den du in der `docker-compose.yml` vergeben hast:
`DATABASE_URL=postgresql://myuser:mypassword@db:5432/mytododb`

---

### 2.2 Die "Magischen Befehle" (Cheatsheet)

| Befehl                                 | Was passiert?                                                                                     |
| :------------------------------------- | :------------------------------------------------------------------------------------------------ |
| **`docker compose up -d`**             | **"Alle Musiker auf die Bühne!"** Startet alle Services im Hintergrund (Detached Mode).           |
| **`docker compose up --build`**        | **"Kostümprobe & Start!"** Baut dein Image neu (bei Code-Änderungen) und startet dann alles.      |
| **`docker compose logs -f`**           | **Live-Ticker:** Zeigt dir in Echtzeit, was in deinen Apps passiert (Fehlersuche!).               |
| **`docker compose ps`**                | **Anwesenheitsliste:** Zeigt an, welche Container gerade laufen und ob sie gesund (healthy) sind. |
| **`docker compose exec app <befehl>`** | **Direkt-Ansage:** Führt einen Befehl _im_ laufenden Container aus (z.B. für Prisma-Befehle).     |
| **`docker compose down -v`**           | **"Vorhang zu!"** Stoppt alle Container und löscht das interne Netzwerk sauber auf.               |

### 2.3 Docker Compose (App + DB(Postgres) )

```yml
services:
  # --- DEIN EXPRESS SERVER (Node.js/Bun) ---
  app:
    # Der Name, unter dem der Container in 'docker ps' erscheint
    container_name: todo-app
    # Sucht das Dockerfile im aktuellen Verzeichnis (.) und baut daraus das Image
    build: .

    # Port-Weiterleitung: <Host-PC Port>:<Container Port>
    ports:
      - "3000:3000"

    # Variablen, die deine App im Code via process.env auslesen kann
    environment:
      # Wichtig: 'db' im Hostnamen bezieht sich auf den Namen des DB-Services unten
      - DATABASE_URL=postgresql://myuser:mypassword@db:5432/mytododb

    # Wartet mit dem Start der App, bis der Datenbank-Container bereit ist
    depends_on:
      - db
    # Automatisch DB + Server starten
    command: sh -c "bunx prisma db push && bun run src/index.ts"

  # --- DIE POSTGRESQL DATENBANK ---
  db:
    # Nutzt ein fertiges Image von Docker Hub (alpine ist besonders klein)
    container_name: todo-db
    image: postgres:15-alpine
    restart: always

    # Diese Variablen konfigurieren den Erststart der Postgres-Datenbank
    environment:
      - POSTGRES_USER=myuser # Der Administrator-Nutzer
      - POSTGRES_PASSWORD=mypassword # Das Passwort dazu
      - POSTGRES_DB=mytododb # Name der Datenbank, die automatisch erstellt wird

    # Persistenz: Speichert die Daten auf deiner echten Festplatte
    # Ohne dies wären alle Todos nach einem Container-Stopp gelöscht!
    volumes:
      - postgres_data:/var/lib/postgresql/data

# Definition der Speicherplätze (Volumes)
# Docker verwaltet den Ordner 'postgres_data' im Hintergrund
volumes:
  postgres_data:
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

### Referenz

- [Dockerfile](https://docker-curriculum.com/#dockerfile)
- [Docker Compose](https://docker-curriculum.com/#docker-compose)
- [Writing a Dockerfile](https://docs.docker.com/get-started/docker-concepts/building-images/writing-a-dockerfile/)
- [What is a container?](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/)

### Repository für die Übung (`docker build -t` Images erstellen)

- [Docker Images mit Bun](https://github.com/dci-fw-tz-025-d01/docker_my_images)

- [Docker Images mit NPM](https://github.com/dci-fw-tz-025-d01/docker_my_images_npm)

### Repository für Übung (`docker-compose` erstellen)

- [Docker Compose mit Bun](https://github.com/dci-fw-tz-025-d01/docker_docker_compose_bun)
- [Docker Compose mit NPM](https://github.com/dci-fw-tz-025-d01/docker_compose_npm)
