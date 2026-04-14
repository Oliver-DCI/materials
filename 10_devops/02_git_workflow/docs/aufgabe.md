# 🧑‍🤝‍🧑 Gruppenübung: Das Team-Dashboard (DevOps-Workflow)

**Dauer:** 120 Minuten | **Ziel:** Einen kompletten Team-Zyklus von Initialisierung bis zum Merge-Konflikt-Management durchlaufen.

---

### Schritt 1: Das Fundament

- **Aktion (Studi A - "The Architect"):**
  1. Erstellt das Projekt: `bun create next-app@latest .`
  2. Auswahl: `App Router`, `TypeScript`, `Tailwind`, `ESLint`.
  3. Erstellt ein Repository auf GitHub (öffentlich).
  4. **Wichtig:** Füge Studi B und C als **Collaborators** hinzu (_Settings -> Collaborators -> Add People_).
- **Aktion (Studi B & C):**
  1. Akzeptiert die Einladung in eurem E-Mail-Postfach!
  2. Klonen: `git clone <url>`.
  3. Installation prüfen: `bun install` und `bun dev`.

---

### Schritt 2: Feature-Branching & Isolation

**Die goldene Regel:** Die `main`-Branch ist heilig. Niemand arbeitet direkt darauf!

- **Studi A (Header):** `git checkout -b feat/header`. Erstellt eine Navigation-Komponente in `components/Header.tsx`.
- **Studi B (User-List):** `git checkout -b feat/user-list`. Baut eine Liste, die Daten von `https://jsonplaceholder.typicode.com/users` lädt. (Nutzt die Fehlerbehandlung aus Tag 1!).
- **Studi C (Footer):** `git checkout -b feat/footer`. Erstellt einen Footer in `components/Footer.tsx` mit dynamischer Jahreszahl.

> **💡 DevOps-Kommentar:** Durch Branches verhindern wir, dass unfertiger Code die Arbeit der anderen blockiert. Das ist "Continuous Integration" im Kleinen.

---

### Schritt 3: Code Review & Quality Gate

- **Push:** Alle pushen ihren Branch: `git push -u origin <branch-name>`.
- **Pull Request (PR):** Jeder erstellt auf GitHub einen PR von seinem Branch nach `main`.
- **Peer Review (Vier-Augen-Prinzip):**
  - Studi A prüft B | Studi B prüft C | Studi C prüft A.
  - **Aufgabe:** Geht auf den Reiter "Files changed", klickt auf eine Zeile und hinterlasst einen konstruktiven Kommentar oder eine Frage.
  - **Approve:** Erst wenn der Reviewer "Approve" klickt, darf der PR gemergt werden.

---

### Schritt 4: Die geplante "Merge-Hölle"

Wir provozieren nun absichtlich einen Konflikt, um die Angst davor zu verlieren.

1.  **Sync:** Alle gehen zurück auf main: `git checkout main` und ziehen den neuesten Stand: `git pull origin main`.
2.  **Die Sabotage:** Alle drei Studis öffnen gleichzeitig die Datei `layout.tsx`.
3.  **Änderung:** Jeder sucht die Zeile mit dem `<title>` (oder fügt im `<body>` einen eigenen Text ein) in **Zeile 10**. Schreibt dort euren Namen hin.
4.  **Der Wettlauf:**
    - **Studi A:** `git add .`, `git commit -m "A was here"`, `git push origin main`. (Erfolg!)
    - **Studi B:** Versucht das Gleiche -> **Rejected!** ❌
      - _Lösung:_ Studi B muss `git pull` machen. VS Code zeigt nun rote/blaue Markierungen. Konflikt lösen, speichern, committen und pushen.
    - **Studi C:** Versucht es nun. Er muss die Änderungen von A **und** B integrieren.

> **🛠️ Profi-Tipp:** Nutzt den "Conflict Editor" in VS Code. Er ist viel übersichtlicher als die manuellen `<<<<<<< HEAD` Zeichen.

---

### Schritt 5: Finale Integration & Deployment

- Alle machen einen finalen `git pull origin main`.
- Prüft das Ergebnis: `bun dev`. Erscheinen alle Komponenten (Header, Liste, Footer) und sind alle Namen im Layout korrekt integriert?
- **Optional (DevOps-Bonus):** Wer traut sich, das Projekt auf **Vercel** oder **Netlify** zu verbinden, damit es live im Netz steht?

---

## 🏁 Reflexionsfragen für das Plenum

1.  **Review-Prozess:** Warum ist es schwerer, eigenen Code zu prüfen als den von anderen?
2.  **Konflikte:** Warum treten Konflikte seltener auf, wenn man kleine, häufige Commits macht?
3.  **Automatisierung:** Welchen Teil dieser Übung könnte ein "Roboter" (GitHub Action) übernehmen? (Antwort: Linting, Type-Check, Tests ausführen).
