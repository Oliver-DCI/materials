# 😎 **Mini-CRUD-Projekt** mit **Bun, TypeScript und Express**

## 🚀 Projekt-Setup und Abhängigkeiten

1.  **Projekt anlegen:**

    ```bash
    bun init -y
    # oder, falls du einen spezifischen Ordner möchtest:
    # mkdir mini-crud-app
    # cd mini-crud-app
    # bun init -y
    ```

    Der `bun init -y` Befehl initialisiert dein Projekt und erstellt die `package.json` und `tsconfig.json` (Bun unterstützt TypeScript von Haus aus\!).

2.  **Abhängigkeiten installieren:**
    Du brauchst `express`, `morgan` und `uuid`, sowie die entsprechenden Type-Definitionen für TypeScript.

    ```bash
    bun add express morgan uuid
    bun add -d @types/express @types/morgan @types/uuid
    ```

3.  **`.env` Datei erstellen:**
    Erstelle eine Datei namens `.env` im Hauptverzeichnis für deine Umgebungsvariablen. Du brauchst mindestens einen Port.

    ```
    # .env
    PORT=3000
    ```

4.  **`package.json` anpassen:**
    Überprüfe deine `package.json`. Du solltest ein `start` oder `dev` Skript hinzufügen, um dein Projekt einfach zu starten.

    _Beispiel für `package.json` (Ausschnitt):_

    ```json
    {
      "name": "mini-crud-app",
      "module": "server.ts",
      "type": "module",
      "scripts": {
        "dev": "bun --watch ./server.ts",
        "start": "bun server.ts"
      },
      ...
    }
    ```

5.  **Ordnerstruktur anlegen:**
    Erstelle die notwendigen Ordner innerhalb eines **`src`**-Ordners, um deinen Code zu strukturieren:

    ```bash
    mkdir -p src/{controllers,routes,services,types}
    touch sever.ts  env.d.ts src/types/todo.ts
    ```

---

## 🏗️ Ordnerstruktur-Übersicht

Deine Ordnerstruktur sollte nun ungefähr so aussehen:

```bash
mini-crud-app/
├── node_modules/
├── db/                  # Falls Notwendig (todos.json)
├── src/
│   ├── controllers/    # Geschäftslogik und Request-Handling
│   ├── routes/         # Routen-Definition (z.B. user.routes.ts)
│   ├── services/       # Daten-Manipulation/Datenbank-Interaktion (CRUD-Logik)
│   ├── types/          # TypeScript Typ-Definitionen (Interfaces/Types)
│   ├── middleware/          # Middlewares
├── .env                # Umgebungsvariablen
├── env.d.ts            # Type für Bun
├── server.ts           # Hauptdatei, App-Initialisierung
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🛠️ Technologien

- **Runtime:** Bun
- **Web Framework:** Express
- **Sprache:** TypeScript
- **Middleware:** Morgan (Logging), uuid (IDs)

## 🔁 Starte dein Projekt

Um die Anwendung im Entwicklungsmodus mit automatischer Aktualisierung zu starten:

```bash
bun dev
```

Die Anwendung sollte unter `http://localhost:<PORT>` verfügbar sein (standardmäßig Port 3000).

## Teste dein Projekt mit:

- Thunder-Client
- Postman
- Imsomnia

**👨🏻‍💻👩🏻‍💻Viel Spaß😎**
