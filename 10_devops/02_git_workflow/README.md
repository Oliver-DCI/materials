# Professional Git & DevOps-Integration

## 1. Arbeiten mit Features (Branching-Strategie)

In DevOps nutzen wir **Short-lived Feature Branches**. Das bedeutet: Ein Branch ist klein, erfüllt eine Aufgabe und wird schnell wieder gelöscht.

- **Vorgehensweise:** Erstelle für jede kleinste Änderung einen neuen Branch (z.B. `feat/login-button` oder `fix/api-header`).
- **DevOps-Begründung – "Continuous Integration" (CI):** Je kleiner der Branch, desto einfacher ist die Integration in den Hauptcode. Große Branches, an denen man zwei Wochen arbeitet, führen zu "Merge-Hölle". DevOps verlangt, dass wir Code **häufig** integrieren, um Integrationsfehler sofort zu finden.

### 1.1 Warum Git in DevOps?

In DevOps automatisieren wir alles. Damit das funktioniert, brauchen wir:

- **Version Control:** Wir müssen jederzeit wissen, welcher Code stabil ist.
- **Traceability:** Wer hat was, wann und warum geändert?
- **Audit-Log:** Sicherheit durch Nachvollziehbarkeit.

### 1.2 Projekt starten

```bash
git init                    # Ein neues lokales Repository erstellen
git remote add origin <URL>  # Mit GitHub verknüpfen
```

---

## 2. Die Macht der Conventional Commits

Schreibe keine Commits wie `Update`, sondern nutze das Schema: `typ: beschreibung` (z.B. `feat: add loading spinner`).

- **DevOps-Begründung – "Automated Changelogs & Versioning":** Tools in der DevOps-Pipeline können diese Nachrichten lesen. Sie entscheiden automatisch:
  1. Muss die Versionsnummer erhöht werden (SemVer)?
  2. Soll ein automatischer Changelog für den Kunden erstellt werden?

**Ohne saubere Commits gibt es keine vollautomatische Dokumentation.**

---

## 3. Pull Requests als "Quality Gates"

Ein PR(`pull request`) ist nicht nur eine Bitte um Erlaubnis, sondern ein technischer Kontrollpunkt.
In DevOps arbeiten wir nicht direkt auf dem `main`-Branch. Der `main`-Branch ist "heilig" und muss immer stabil sein.

- **Was passiert im Hintergrund?** Sobald du einen **PR** öffnest, springen in einer echten DevOps-Umgebung die **GitHub Actions** an. Sie bauen die App und lassen Tests laufen.

- **DevOps-Begründung – "Shift Left":** "Shift Left" bedeutet, Fehler so früh wie möglich (links im Prozess) zu finden. Ein Review durch einen Kollegen findet logische Fehler, die automatische Pipeline findet technische Fehler. Das sorgt dafür, dass der `main`-Branch immer **deployable** (auslieferbar) bleibt.

**Dein Workflow beim PR**

1.  Push deinen Feature-Branch zu GitHub.
2.  Öffne auf GitHub einen **Pull Request (PR)**.
3.  **Code Review:** Ein Teammitglied schaut über deinen Code, gibt Feedback oder bestätigt (Approve).
4.  **Merge:** Erst wenn alles okay ist, wird der Code in den `main` gemergt.

> **DevOps-Fokus:** Später werden wir automatisierte Tests (Tag 3 & 5) in diesen PR-Prozess einbauen. Der Code darf nur gemergt werden, wenn die Tests grün sind!

---

## 4. Hilfe! Ein Merge-Konflikt!

Keine Panik. Ein Konflikt entsteht nur, wenn zwei Leute die gleiche Zeile geändert haben.

1.  Git sagt dir: `CONFLICT (content): Merge conflict in page.tsx`.
2.  Öffne die Datei in VS Code.
3.  Wähle: `Accept Current Change` (deins), `Accept Incoming Change` (das andere) oder `Accept Both`.
4.  `git add .` und `git commit` – Problem gelöst.

## 5. Die Gefahr: `.gitignore` und Secrets

Die `.gitignore` ist dein wichtigstes Security-Werkzeug.

- **Was muss rein?** `node_modules`, `.env`, `.next`, `dist`.

- **DevOps-Begründung – "Security & Artifact Management":**

1. **Sicherheit:** Wenn ein API-Key im Git landet, ist er "verbrannt" und muss gelöscht werden. Hacker scannen GitHub-Repos in Sekunden nach Passwörtern.
2. **Artefakt-Trennung:** Git speichert **Quellcode**, keine **Artefakte** (gebauten Code wie `.next`). Gebaute Dateien machen das Repo unnötig riesig und führen zu Fehlern, weil sie nicht für jede Umgebung passen.

---

## 6. Branch-Schutz (Branch Protection)

Profi-Teams können/dürfen meistens gar nicht direkt in den `main`-Branch pushen.

- **DevOps-Begründung – "Governance":** Wir schützen den `main`-Branch durch Regeln. Man braucht mindestens ein "Approve" von einem Kollegen und grüne Tests. Das garantiert eine gleichbleibend hohe Code-Qualität ohne menschliches Vergessen.

---

## 7. Der Standard-Workflow (Cheat Sheet)

1.  **Holen:** `git pull origin main` (Immer zuerst den neuesten Stand holen!)
2.  **Branch erstellen:** `git checkout -b feature/mein-neues-feature`
3.  **Arbeiten:** Code schreiben in VS Code.
4.  **Staging:** `git add .` (Änderungen für den Commit vormerken)
5.  **Committen:** `git commit -m "feat: add user fetch logic"`
    - _Tipp: Nutze [Conventional Commits](https://www.conventionalcommits.org/) (feat:, fix:, docs:)._
6.  **Pushen:** `git push origin feature/mein-neues-feature`

### Checkliste für die Teamarbeit (Die "Definition of Done")

Bevor ein Feature als "erledigt" gilt, müssen sie folgende DevOps-Fragen im Kopf abhaken:

1. [ ] Habe ich einen eigenen Branch genutzt? (Isolierung)
2. [ ] Ist mein Commit-Name aussagekräftig? (Dokumentation)
3. [ ] Sind keine unnötigen Dateien (node_modules) im `git status`? (Sauberkeit)
4. [ ] Habe ich einen PR erstellt und einen Kollegen um Review gebeten? (Vier-Augen-Prinzip)

---

### Kurzes Wissens-Quiz für das Ende (Vorschlag)

- **Frage 1:** Warum pushen wir nicht direkt in den `main`?
  - _Antwort:_ Um die Stabilität der Produktion nicht zu gefährden und Reviews/Tests zu ermöglichen.

- **Frage 2:** Was passiert, wenn ein Secret (Passwort) einmal in Git gepusht wurde?
  - _Antwort:_ Es bleibt in der Historie sichtbar, selbst wenn es im nächsten Commit gelöscht wird. Es muss ungültig gemacht werden.

- **Frage 3:** Was hat "Continuous Integration" mit kleinen Branches zu tun?
  - _Antwort:_ Kleine Branches minimieren Merge-Konflikte und lassen uns Fehler schneller finden.

---
