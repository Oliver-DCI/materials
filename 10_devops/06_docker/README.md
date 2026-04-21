# 🐳 Docker Grundlagen: Von der Sandbox in die Cloud

## Lernziele

- den Unterschied zwischen **Image** und **Container** verstehen
- grundlegende Docker-Befehle sicher anwenden
- Container verwalten (**anzeigen**, **erstellen, starten, stoppen und löschen**)
- verstehen, warum Docker reale Probleme in der Entwicklung löst
- Ports nutzen
- den Zusammenhang zwischen `create + start` und `run` erkennen

---

## 1. Was ist Docker?

Docker ist eine Software, mit der du Programme einfach verpacken und überall ausführen kannst.

### 1.1 Warum Docker?

Typische Probleme in der Praxis:

- **Versionen:** „Ich habe Node 18, du Node 16.“
- **Betriebssysteme:** „Auf Mac läuft’s, auf Windows nicht.“
- **Abhängigkeiten:** „Bei mir fehlt ein Paket.“

👉 Klassiker:
**„Auf meinem Rechner läuft’s!“**

### Typische Probleme in der Praxis

- ❌ „Bei mir funktioniert es!“
- ❌ Unterschiedliche Versionen (Node, Python, DB)
- ❌ Komplexe Setups für neue Entwickler
- ❌ Deployment ist fehleranfällig

---

### 1.2 Lösung

Docker verpackt:

- Anwendung
- Abhängigkeiten
- Konfiguration

➡️ in einen **Container** 🐳

---

### 1.2 Vorteil

- gleiche Umgebung überall
- schnell startbar
- leichtgewichtig

### Zusammenfassung

Docker löst genau diese Probleme, indem es:

- 📦 **Alles in ein Paket packt** (Code + Umgebung)
- 🔁 **Reproduzierbarkeit garantiert**
- 🚀 **Deployment vereinfacht**

---

## 2. Was ist ein Container?

👉 Ein Container ist wie eine Box 📦, in der deine Anwendung läuft.
👉 Ein Docker-Container enthält Software → läuft überall gleich
**Eigenschaften:**

→ isoliert (läuft unabhängig vom System)
→ leichtgewichtig (schneller als virtuelle Maschinen)
→ schnell startbar

### 2.1 📦 Container vs. Virtuelle Maschinen

| Feature    | Virtuelle Maschinen (VMs)💻 | Docker Container 🐳         |
| ---------- | --------------------------- | --------------------------- |
| Isolierung | Eigenes Betriebssystem      | Teilt sich Kernel mit Host  |
| Ressourcen | Eher Schwer (GB)            | Sehr Leicht (MB)            |
| Startzeit  | Minuten                     | Sekunden                    |
|            | ideal für Apps              | ideal für komplette Systeme |

---

### 2.2 🚢 Mentales Modell (sehr wichtig!)

> Ein Container ist wie ein **Schiffscontainer**
> → Egal was drin ist: Er läuft überall gleich.

## 3. Setup

- [Docker Desktop installieren](./docs/setup.md)
- [Optional: Account bei Docker Hub](https://hub.docker.com/search?badges=official)

---

## 4. Schritt für Schritt mit Docker arbeiten

| Konzept    | Bedeutung         | Analogie 🍴         |
| ---------- | ----------------- | ------------------- |
| Dockerfile | Bauanleitung      | Rezept 📖           |
| Image      | Fertiges Abbild   | Tiefkühlgericht ❄️  |
| Container  | Laufende Instanz  | Serviertes Essen 🍝 |
| Docker Hub | Online-Repository | Supermarkt 🛒       |

👉 **Wichtiger Gedanke:**
Ein Image ist **unveränderlich**, ein Container ist **lebendig**.

### 4.1 Image herunterladen

```bash
docker pull mongo
```

## → Lädt das MongoDB-Image von Docker Hub

### 4.2 Image anzeigen

```bash
docker images
```

## → Zeigt alle heruntergeladenen Images

### 4.3 Container erstellen (WICHTIG!)

```bash
docker create  mongo
docker create --name my-mongo mongo

```

→ Container existiert, läuft aber noch nicht!

---

### 4.4 Container starten

```bash
docker start conatiner_id
## Oder
docker start my-mongo
```

### 4.5 Laufende Container anzeigen

```bash
docker ps
```

### 4.6 Alle Container anzeigen

```bash
docker ps -a
```

### 4.6 Container stoppen

```bash
docker stop my-mongo
## oder
docker stop container_id
```

### 4.7 Container löschen

```bash
docker rm my-mongo
## Oder
docker rm conatiner_id
```

→ ⚠️ Nur möglich, wenn gestoppt!

---

### 4.8 Image löschen

```bash
docker image rm mongo
```

## 5. Port einrichten und `docker run`

**`docker run = docker create + docker start`**

```bash
docker run  --name my-mongo -d -p 27017:27017 mongo
docker run --name my-server -d -p 8080:80 nginx
```

**Zugriff** Browser öffnen → Erfolgserlebnis(`http://localhost:8080/`)
**Zugriff** `localhost:8080``

#### 🔍 Erklärung

- `-d` → Hintergrund
- `--name` → Name
- `-p` → Port(Publish)

---

#### Zusammenfassend

Docker verbessert die Portabilität, Skalierbarkeit und Ressourceneffizienz von Anwendungen. Typische Anwendungsfelder sind Microservices-Architekturen, CI/CD-Pipelines, hybride Clouds und KI/ML-Workloads. Alle führenden Cloud-Anbieter ( AWS, Microsoft Azure, Google Cloud ) unterstützen Docker nativ.

| Befehl          | Kurzbeschreibung    | Erklärung                                                                                                                                                   |
| --------------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `docker pull`   | Image herunterladen | Lädt ein Image (Vorlage) aus einem Registry (z. B. Docker Hub) auf deinen lokalen Rechner. Ohne Image kannst du keinen Container erstellen.                 |
| `docker create` | Container erstellen | Erstellt einen Container aus einem Image, startet ihn aber **noch nicht**. Du kannst dabei Einstellungen wie Name, Ports oder Umgebungsvariablen festlegen. |
| `docker start`  | Container starten   | Startet einen bereits erstellten (oder gestoppten) Container. Der Container beginnt jetzt zu laufen.                                                        |
| `docker stop`   | Container stoppen   | Beendet einen laufenden Container sauber (mit Signal zum Herunterfahren). Der Container bleibt erhalten und kann später wieder gestartet werden.            |

### Kurz erklärt in Reihenfolge:

1. **`pull`** → du holst die Vorlage
2. **`create`** → du baust daraus einen Container
3. **`start`** → du schaltest ihn ein
4. **`stop`** → du schaltest ihn aus

---

## 6. Alles in einem:: `docker run`

```bash
docker run  --name my-mongo -d -p 27017:27017 mongo
docker run --name my-server -d -p 8080:80 nginx
```

## Browser öffnen → Erfolgserlebnis(`http://localhost:8080/`)

## 🔍 Erklärung

- `-d` → Hintergrund
- `--name` → Name
- `-p` → Port(Publish)

---

### Zusammenfassend

---

## 7. Zusammenfassung

### Docker Workflow – Übersicht

| Befehl                                      | Beschreibung                                   |
| ------------------------------------------- | ---------------------------------------------- |
| `bash docker pull mongo `                   | 📥 Lädt das MongoDB-Image von Docker Hub       |
| `bash docker create --name my-mongo mongo ` | 🏗️ Erstellt einen Container (läuft noch nicht) |
| `bash docker start my-mongo `               | ▶️ Startet den Container                       |
| `bash docker stop my-mongo `                | ⏹️ Stoppt den Container                        |
| `bash docker rm my-mongo `                  | 🗑️ Löscht den Container (muss gestoppt sein)   |
| `bash docker image rm mongo `               | 🧹 Löscht das Image                            |
| `bash docker ps `                           | 🔍 Zeigt **laufende** Container                |
| `bash docker ps -a `                        | 📋 Zeigt **alle** Container (auch gestoppte)   |
| `bash docker logs my-mongo `                | 📜 Zeigt Logs des Containers                   |
| `bash docker logs --follow my-mongo `       | 🔄 Zeigt Logs **live** (wie `tail -f`)         |

### Weitere Referenzen

- [Docker for beginners](https://docker-curriculum.com/#setting-up-your-computer)
- [Docker Hub](https://hub.docker.com/)
- [What is Docker?](https://www.geeksforgeeks.org/devops/introduction-to-docker/)
