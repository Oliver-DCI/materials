## 1\. Bun & Express: Best Practice Setup

### 1\.1 Bun Projektinitialisierung

1.  **Initialisierung:** Erstelle ein neues Projekt und lass Bun deine `package.json` einrichten.
    ```bash
    mkdir server  ## Ordner erstellen
    cd server     ## zum Ordner server wechsseln
    bun init -y   ## Projekt initialisieren
    ```
2.  **Abhängigkeiten installieren:** Installiere Express .
    ```bash
    bun add express                       # Express installieren
    bun add -d @types/express             # Express fürs Projekt installieren
    bun add express &&  -d @types/express # Shorthand
    ```
3.  **Start-Skript definieren:** Fügen Sie Ihrem `package.json` ein Start-Skript hinzu, das Bun zum Ausführen Ihrer Hauptdatei verwendet.
    ```json
    "scripts": {
      "start": "bun run index.ts",
      "dev": "bun --watch index.ts"
    }
    ```
4.  **Projekt starten**
    Um das projekt zu starten, schreib am Terminal den Befehl `bun dev` oder `bun run dev`.

    ```ts
    bun dev
    ```
