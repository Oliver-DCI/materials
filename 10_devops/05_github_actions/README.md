# GitHub Actions: Das "Zero-Tolerance" Quality Gate

In diesem Modul lernen wir, wie wir GitHub von einem reinen Speicherort in einen **intelligenten Türsteher** verwandeln. Kein Code gelangt in den `main` Branch, der nicht unseren Qualitätsstandards entspricht.

## Das Ziel: Höchste Code-Qualität

Wir bauen eine **CI-Pipeline (Continuous Integration)**, die jeden Push und Pull Request automatisch überprüft.

- **Unordentlicher Code:** Prettier-Formatierung fehlt.
- **Unsaubere Logik:** ESLint findet potenzielle Fehler.
- **Typ-Fehler:** Die TypeScript-Kompilierung schlägt fehl.
- **Logik-Fehler:** Unit- & Komponenten-Tests (Vitest) scheitern.
- **Sicherheitslücken:** Bekannte Schwachstellen in Paketen (`audit`).

## 👉 Nur wenn alles grün ist, darf der Code rein ✅

## 1. Was sind GitHub Actions?

Eine Action ist ein automatisierter Schritt, der ausgeführt wird, wenn etwas im Projekt passiert.

**Typischer Ablauf**(Das ist ein zentraler Teil von DevOps)

```
Code push → Tests laufen → Build → Deployment
```

### Wichtige Begriffe

| Begriff      | Erklärung                                                            |
| :----------- | :------------------------------------------------------------------- |
| **Event**    | Der Auslöser (z. B. `push` oder `pull_request`).                     |
| **Workflow** | Die gesamte Anleitung, definiert in einer `.yml`-Datei.              |
| **Job**      | Eine Gruppe von Aufgaben. Jobs laufen standardmäßig parallel.        |
| **Step**     | Einzelne Befehle (z. B. "Installiere Bun", "Führe Tests aus").       |
| **Runner**   | Der virtuelle Computer (Ubuntu), auf dem die Action ausgeführt wird. |

---

## 2.Aufbau einer einfachen CI-Pipeline

**Beschreibung**
→ **Name**, Wie heißt die Action?

→ **On**, der Auslöser(Trigger)

→ **Runs-on**, der gemietete Computer bei GitHub.

→ **Steps**, was der Computer nacheinander tun soll.

_Erst verstehen, dann erweiteren_

```yaml
# 📌 Name der Pipeline (frei wählbar)
name: Einfache CI Pipeline

# 🔔 Wann soll die Pipeline starten?
on:
  push:
    branches: ["main"] # Bei jedem Push auf main
  pull_request:
    branches: ["main"] # Bei Pull Requests auf main
  workflow_dispatch: # Manuell im GitHub UI startbar

# 🧩 Jobs = Aufgaben, die ausgeführt werden
jobs:
  build:
    # 🖥️ Umgebung (virtuelle Maschine)
    runs-on: ubuntu-latest

    # 🔄 Schritte, die nacheinander ausgeführt werden
    steps:
      # 📥 1. Repository herunterladen
      - name: Code auschecken
        uses: actions/checkout@v4

      # 💬 2. Einfaches Beispiel: Ausgabe im Terminal
      - name: Begrüßung ausgeben
        run: echo "Hallo liebe Studierende, die CI läuft erfolgreich!"

      # 🕒 3. Aktuelle Zeit anzeigen
      - name: Aktuelle Zeit anzeigen
        run: date
```

---

## 3. Den "Türsteher" testen (Live-Demo)

1.  **Neuen Branch erstellen:** `git checkout -b feature/demo`
2.  **Fehler einbauen:** Unbenutzte Variable erstellen oder Testwert verfälschen.
3.  **Hochladen & PR:** `git push` und auf GitHub einen Pull Request öffnen.
4.  **Logs lesen:** Klicke im PR auf "Details", um den "roten" Fehler im Log zu finden.

✅ Ziel

→ Fehler verstehen und beheben
→ Danach wird die Pipeline grün

---

## 4. Wichtiges Konzept: „Fail Fast“

👉 Die Pipeline stoppt sofort, wenn ein Fehler auftritt.

**Beispiel:**

- Test schlägt fehl
  → Build wird nicht ausgeführt
  → Deployment wird nicht gestartet

👉 Vorteil:
→ schnelleres Feedback
→ weniger kaputter Code

### Fazit

Mit GitHub Actions:

→ wird Qualität automatisch geprüft
→ werden Fehler früh erkannt
→ wird Teamarbeit sicherer

_Viel Erfolg! Bei einem roten Kreuz ❌ immer erst die Logs lesen!_

## Interne Links

- [Ausführliche Beschreibung](./docs/example.md)
- [Beispiel für Projekt mit Vercel](./docs/ci_cd_vercel.md)

### Weitere Referenzen

### Aufgabe

[260420-devops_github_actions](https://classroom.github.com/a/1RqsER_N)
