# 🚀 Dokumentation: Express Server mit Docker & Bun (TS)

Diese Anleitung beschreibt den Workflow für die Nutzung von Bun. Da Bun TypeScript nativ versteht, fällt der Kompilierungsschritt weg.

### 1. Lokal testen (Entwicklung)

Mit Bun kannst du deine TypeScript-Datei direkt ausführen, ohne sie vorher in JavaScript umzuwandeln.

- **Lokal starten:**
  ```bash
  bun src/index.ts
  ```
  _Was passiert hier?_ Bun liest die `.ts`-Datei direkt ein und führt sie aus. Es ist kein `npx tsc` mehr nötig.

---

### 2. Docker-Image erstellen

Wir nutzen das offizielle `oven/bun`-Image, welches für Performance optimiert ist.

- **Docker Image bauen:**
  ```bash
  docker build -t my-bun-server .
  ```
  _Erklärung:_ Das Image wird nun auf Basis von Bun gebaut, was oft deutlich schneller geht als mit Node.

---

### 3. Container verwalten

- **Container starten:**

  ```bash
  docker run -d -p 3000:3000 --name bun-server my-bun-server
  ```

  - `-d`: Läuft im Hintergrund.
  - `-p 3000:3000`: Port-Weiterleitung.
  - `--name bun-server`: Name des Containers.

- **Logs prüfen:**
  ```bash
  docker logs bun-server
  ```

---

### 4. Im Browser testen

**URL:** [http://localhost:3000/](http://localhost:3000/)

---

### Vergleich: Node.js vs. Bun im Dockerfile

| Feature             | Node.js (Standard)   | Bun                     |
| :------------------ | :------------------- | :---------------------- |
| **Kompilieren**     | Erforderlich (`tsc`) | **Nicht nötig** (nativ) |
| **Startzeit**       | Normal               | **Extrem schnell**      |
| **Laufzeit**        | `node dist/index.js` | `bun src/index.ts`      |
| **Package Manager** | `npm`                | `bun install`           |
