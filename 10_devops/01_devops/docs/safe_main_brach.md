## Praxis-Guide: Den `main`-Branch schützen

In einem professionellen Setup ist der `main`-Branch "heilig". Er repräsentiert immer die funktionierende Version deiner App. So stellst du sicher, dass nur geprüfter Code dort landet:

### Schritt 1: GitHub Settings öffnen

1. Gehe in deinem GitHub-Repository auf den Tab **Settings** (oben rechts).
2. Klicke im linken Menü unter der Sektion "Code and automation" auf **Branches**.

### Schritt 2: Regel hinzufügen

1. Klicke auf den Button **Add branch protection rule**.
2. Gib bei **Branch name pattern** exakt `main` ein.

### Schritt 3: Die wichtigsten Schutzfaktoren aktivieren

Aktiviere folgende Checkboxen, um den DevOps-Workflow zu erzwingen:

- **[x] Require a pull request before merging**
  - _Was es macht:_ Niemand kann mehr `git push origin main` machen. Jede Änderung muss über einen **Pull Request (PR)** kommen.
  - _Zusatz-Option:_ Aktiviere **Require approvals**, wenn du möchtest, dass mindestens eine andere Person den Code erst absegnen muss (wichtig im Team).

- **[x] Require status checks to pass before merging**
  - _Was es macht:_ Hier wird die Verbindung zu deiner **CI (GitHub Actions)** hergestellt.
  - _Aktion:_ Suche in der Suchzeile darunter nach deinem Build-Job (z.B. `build` oder `lint`). Der PR kann erst gemergt werden, wenn GitHub Actions "Grün" meldet.

- **[x] Do not allow bypassing the above settings**
  - _Was es macht:_ Diese Regel gilt auch für Administratoren (also dich). Es zwingt dich zur Selbstdisziplin!

### Schritt 4: Speichern

Klicke unten auf **Create** oder **Save changes**.

---

## 💡 Wie sieht dein Arbeitsalltag jetzt aus?

Ab jetzt folgt dein Workflow immer diesem sicheren Muster:

1.  **Lokal:** Du erstellst einen Branch: `git checkout -b feature-xy`.
2.  **Code:** Du entwickelst dein Feature.
3.  **Push:** Du schiebst den Branch hoch: `git push origin feature-xy`.
4.  **PR:** Du öffnest auf GitHub einen **Pull Request**.
5.  **Check:** \* **Vercel** baut automatisch eine **Preview-URL**. Du klickst drauf und testest im Browser.
    - **GitHub Actions** rattert los und prüft deinen Code auf Fehler.
6.  **Merge:** Erst wenn beide "Grün" sind, klickst du auf **Merge**. Vercel aktualisiert sofort deine echte Webseite.

---
