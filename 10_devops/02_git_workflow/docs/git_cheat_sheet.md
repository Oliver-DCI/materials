# Git Cheat-Sheet: Dein Weg in die Arbeit

Dieses Blatt ist dein Kompass, um Code sicher von deinem Laptop zu GitHub zu übertragen, damit Vercel ihn automatisch veröffentlichen kann.

## 1. Den Überblick behalten

Bevor du speicherst, solltest du immer wissen, wo du stehst.

- `git status` — **Der Check:** Welche Dateien sind neu oder geändert? (Rot = geändert, Grün = bereit zum Speichern).
- `git branch` — **Der Standort:** Auf welchem "Ast" arbeitest du gerade? (Achte darauf, dass dort nicht `main` steht, wenn du an neuen Features arbeitest!).

---

## 2. Der Speicher-Prozess (Die "Pipeline-Zündung")

In DevOps sichern wir Code nicht einfach nur, wir "shippen" ihn. Dieser Prozess triggert bei Vercel automatisch den Build-Prozess.

1.  **Vormerken (Stage):**
    `git add .`
    _(Du packst alle Änderungen in den Umzugskarton. Der Punkt steht für "Alles".)_
2.  **Bestätigen (Commit):**
    `git commit -m "feat: füge Kontaktformular hinzu"`
    _(Du klebst das Etikett auf den Karton. **Tipp:** Nutze klare Nachrichten wie `feat:` für Neues oder `fix:` für Fehlerbehebungen.)_
3.  **Veröffentlichen (Push):**
    `git push origin DEIN-BRANCH-NAME`
    _(Du schickst den Karton ab. Sobald der Code bei GitHub landet, fängt Vercel im Hintergrund an zu arbeiten!)_

---

## 3. Zweige nutzen (Branching) – Die DevOps-Regel #1

Arbeite nie direkt auf der Live-Seite (`main`). Erstelle für jede Aufgabe einen eigenen Bereich:

- `git checkout -b feature/mein-neues-feature` — Erstellt einen neuen Ast und springt sofort dorthin.
- `git checkout main` — Wechselt zurück zum Hauptzweig.
- `git pull` — Holt die neuesten Änderungen von GitHub auf deinen Rechner (Wichtig, wenn Teammitglieder Code hochgeladen haben).

---

## 4. Hilfe, Notfall-Befehle! 

Fehler sind Teil des Lernprozesses. So biegst du es wieder gerade:

- **Alles rückgängig machen (vor dem Add):**
  `git restore .`
  _(Vorsicht: Alle ungespeicherten Änderungen seit dem letzten Commit werden gelöscht!)_
- **Nur eine Datei zurücksetzen:**
  `git restore dateiname.tsx`
- **Letzten Commit "auspacken" (Code behalten):**
  `git reset --soft HEAD~1`
  _(Der Commit ist weg, aber dein geschriebener Code ist noch da – ideal, um das Commit-Etikett zu korrigieren.)_

---

## Profi-Hacks für das Terminal

- **Tab-Taste:** Tippe die ersten Buchstaben eines Dateinamens und drücke `Tab` – das Terminal vervollständigt den Rest.
- **Pfeiltaste oben:** Blättere durch deine letzten Befehle.
- **clear:** Macht das Terminal-Fenster wieder leer und übersichtlich.

---

##  Der Big Picture Workflow

1.  **💻 Lokal:** Du entwickelst in VS Code auf einem **Feature-Branch**.
2.  **🐙 GitHub:** Du "pusht" deinen Branch hoch und öffnest einen **Pull Request**.
3.  **⚡ Vercel:** Erstellt automatisch eine **Preview-URL**. Du checkst die Seite.
4.  **🚀 Merge:** Du führst den Branch in `main` zusammen – Vercel schaltet die Änderungen für alle Nutzer live.

---
