# Typische Actions (mit Zweck)

(Mithilfe von Chat-GPT erstellt und bearbeitet )

## 🧪 1. Test Actions

👉 Führt automatisch Tests aus

```yaml
- name: Run Tests
  run: npm test
```

💡 Warum?

- Fehler früh erkennen
- Qualität sichern

---

## 🏗️ 2. Build Actions

👉 Baut dein Projekt (z. B. Frontend oder Backend)

```yaml
- name: Build App
  run: npm run build
```

💡 Warum?

- Code wird in lauffähige Version umgewandelt

---

## 🚀 3. Deployment Actions

👉 Deployt deine App automatisch

```yaml
- name: Deploy
  run: echo "Deploying..."
```

💡 Warum?

- Kein manuelles Hochladen mehr
- Schnellere Releases

---

## 🔍 4. Lint / Code Quality Actions

👉 Prüft Code-Stil und Fehler

```yaml
- name: Lint
  run: npm run lint
```

💡 Warum?

- Sauberer, konsistenter Code

---

## 🔐 5. Security Actions

👉 Checkt Sicherheitslücken

💡 Beispiele:

- Dependencies scannen
- Secrets prüfen

---

## 📦 6. Package / Release Actions

👉 Erstellt Releases oder Versionen

💡 z. B.:

- npm publish
- GitHub Release erstellen

---

## 🔄 7. CI/CD Workflow Actions

👉 Kombination aus allem:

- **CI (Continuous Integration)**
  → Code wird automatisch getestet

- **CD (Continuous Deployment)**
  → Code wird automatisch deployed

---

# 🧩 Beispiel kompletter Workflow

```yaml
name: CI Pipeline

on: [push]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Install
        run: npm install

      - name: Test
        run: npm test

      - name: Build
        run: npm run build
```

---

# 🧠 Warum sind Actions wichtig?

Ohne Actions:

- ❌ alles manuell
- ❌ fehleranfällig
- ❌ langsam

Mit Actions:

- ✅ automatisiert
- ✅ reproduzierbar
- ✅ schnell
- ✅ zuverlässig

---

# 🔥 Kurz gesagt

👉 Actions = **Automatisierung in DevOps**

Du brauchst sie für:

- Tests 🧪
- Builds 🏗️
- Deployments 🚀
- Qualität 🔍
- Sicherheit 🔐

---

## Beispiel eien Code

```yaml
name: CI Quality Gate

# 🔔 Wann soll die Pipeline laufen?
on:
  push:
    branches: ["main"] # Bei jedem Push auf main
  pull_request:
    branches: ["main"] # Bei PRs Richtung main

jobs:
  test-and-lint:
    runs-on: ubuntu-latest

    steps:
      # 📥 1. Repository klonen
      - name: Checkout Code
        uses: actions/checkout@v4

      # 🟢 2. Bun installieren
      - name: Setup Bun
        uses: oven-sh/setup-bun@v1
        with:
          bun-version: latest

      # ⚡ 3. Cache für Dependencies (schneller!)
      - name: Cache Bun dependencies
        uses: actions/cache@v4
        with:
          path: ~/.bun/install/cache
          key: ${{ runner.os }}-bun-${{ hashFiles('bun.lockb') }}
          restore-keys: |
            ${{ runner.os }}-bun-

      # 📦 4. Abhängigkeiten installieren
      - name: Install Dependencies
        run: bun install --frozen-lockfile

      # 🔐 5. Security Check
      - name: Security Audit
        # Prüft bekannte Sicherheitslücken
        run: bun audit

      # 🧠 6. TypeScript prüfen (ohne Build)
      - name: TypeScript Check
        # Verhindert kaputten Code frühzeitig
        run: bun x tsc --noEmit

      # 🧹 7. Code Style prüfen
      - name: Linting Check (ESLint)
        run: bun run lint

      # 🧪 8. Tests ausführen
      - name: Run Vitest Tests
        # --run = kein Watch Mode (CI geeignet)
        run: bunx vitest run --reporter=verbose

      # 🏗️ 9. Build erstellen
      - name: Build Project
        # Produktion Build
        run: bun run build

      # 📦 10. Build Artefakt speichern
      - name: Archive Production Artifact
        # dist/ wird für spätere Jobs gespeichert
        uses: actions/upload-artifact@v4
        with:
          name: dist-files
          path: dist/
```
