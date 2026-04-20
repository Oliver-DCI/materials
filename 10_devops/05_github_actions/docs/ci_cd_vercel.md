
---

#  1. Beispiel 1: CI + CD mit Vercel (einfach & schnell)

Perfekt für:

* Frontend
* Next.js
* kleine APIs

Mit Vercel

---

## 1.1 Voraussetzungen

Du brauchst:

* Vercel Account
* Projekt verbunden mit GitHub
* Secrets in GitHub:

```
VERCEL_TOKEN
VERCEL_ORG_ID
VERCEL_PROJECT_ID
```

---

## 1.2: Pipeline 

```yaml
name: CI + CD (Vercel)

on:
  push:
    branches: ["main"]

jobs:
  ci:
    runs-on: ubuntu-latest

    steps:
      # 1. Code holen
      - name: Code auschecken
        uses: actions/checkout@v4

      # 2. Bun installieren
      - name: Bun Setup
        uses: oven-sh/setup-bun@v1

      # 3. Dependencies installieren
      - name: Installieren
        run: bun install --frozen-lockfile

      # 4. Code prüfen
      - name: Lint
        run: bun run lint

      - name: TypeScript prüfen
        run: bun x tsc --noEmit

      # 5. Tests
      - name: Tests ausführen
        run: bunx vitest run

      # 6. Build
      - name: Build erstellen
        run: bun run build

  deploy:
    needs: ci   # 👈 läuft nur wenn CI erfolgreich
    runs-on: ubuntu-latest

    steps:
      - name: Code auschecken
        uses: actions/checkout@v4

      - name: Deployment zu Vercel
        run: bunx vercel deploy --prod --token=${{ secrets.VERCEL_TOKEN }}
```

---

## 1.3 Verlauf

| Schritt  | Warum?             |
| -------- | ------------------ |
| Checkout | Holt deinen Code   |
| Install  | Installiert Pakete |
| Lint     | Findet Code-Fehler |
| Tests    | Prüft Logik        |
| Build    | Baut App           |
| Deploy   | Macht App live     |

👉 Wichtig:

```yaml
needs: ci
```

→ Deployment nur wenn alles funktioniert ✅

---



## 2. Wichtiges Konzept (prüfungsrelevant)

👉 **Fail Fast Prinzip**

Wenn ein Schritt fehlschlägt:

❌ Pipeline stoppt sofort
❌ Kein Deployment

👉 Beispiel:

* Test schlägt fehl
  → Deployment wird **nicht ausgeführt**

---

