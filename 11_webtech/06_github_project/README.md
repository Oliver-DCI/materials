# 🚀 Teamprojekt Development

## 👥 Teamstruktur & Rollen

Jedes Team ( min. 2 Personen) definiert klare Verantwortlichkeiten, um "Merge-Chaos" zu vermeiden.

| Rolle                      | Primäre Verantwortung                                                        |
| -------------------------- | ---------------------------------------------------------------------------- |
| **Team Lead / Maintainer** | Repository-Setup, Branch Protection, Finaler Review vor Release nach `main`. |
| **Developer A**            | Feature-Entwicklung, Testing, Peer-Review für Developer B.                   |
| **Developer B**            | Feature-Entwicklung, Testing, Peer-Review für Developer A.                   |

---

## 📁 Repository-Strategien

Teams entscheiden sich zu Projektbeginn für **einen** Architektur-Ansatz:

### Option A: Monorepo (Empfohlen)

Alle Komponenten befinden sich in einem Repository, getrennt durch Unterverzeichnisse.

- **Vorteil:** Atomare Commits über das gesamte System hinweg; eine einzige "Source of Truth".
- **Struktur:** `/frontend`, `/backend`, `/shared`.

### Option B: Polyrepo

Jeder Service (z.B. Frontend, API) hat ein eigenes Repository.

- **Vorteil:** Maximale Entkopplung und unabhängige Skalierung.
- **Herausforderung:** Erfordert Disziplin bei versionsübergreifenden Änderungen.

---

## Git Workflow & Branching

Wir nutzen ein vereinfachtes **Git Flow** Modell.

### Die Branch-Hierarchie

1. **`main` (Protected):** Repräsentiert den stabilen Produktionszustand. Direkte Commits sind untersagt.
2. **`develop` (Default):** Der Integrations-Branch für die laufende Entwicklung. Alle Features fließen hier zusammen.
3. **`feature/<issue-id>-beschreibung`:** Temporäre Branches für einzelne Aufgaben.

### Branch Protection Rules

Für den `develop`-Branch (und `main`) müssen folgende Regeln in GitHub aktiviert werden:

- **Require a pull request before merging.**
- **Require status checks to pass before merging** (falls CI vorhanden).
- **Restrict pushes:** Nur der Team Lead darf (in Ausnahmen) direkt pushen.

---

## ✨ Commit- & Coding-Standards

Um die Historie lesbar zu halten, nutzen wir [Conventional Commits](https://www.google.com/search?q=https://www.conventionalcommits.org/).

**Format:** `<typ>: <kurzbeschreibung>`

| Typ        | Beschreibung                                             | Beispiel                              |
| ---------- | -------------------------------------------------------- | ------------------------------------- |
| `feat`     | Eine neue Funktion für den Nutzer.                       | `feat: login validierung hinzugefügt` |
| `fix`      | Eine Fehlerbehebung.                                     | `fix: navbar überlappung behoben`     |
| `docs`     | Änderungen an der Dokumentation.                         | `docs: setup-anleitung ergänzt`       |
| `refactor` | Codeänderung, die weder Bug fixt noch Feature hinzufügt. | `refactor: user-service vereinfacht`  |
| `test`     | Hinzufügen oder Korrigieren von Tests.                   | `test: unit tests für api-auth`       |

---

## Der Entwicklungszyklus (Step-by-Step)

1. **Sync:** `git checkout develop` gefolgt von `git pull origin develop`.
2. **Branch:** `git checkout -b feature/12-navbar-setup`.
3. **Work:** Code schreiben, testen und lokal committen.
4. **Push:** `git push origin feature/12-navbar-setup`.
5. **Pull Request (PR):** Erstelle einen PR von `feature/...` nach `develop`.

- Verknüpfe das Issue: schreibe `Closes #12` in die PR-Beschreibung.

6. **Review:** Ein Teammitglied prüft den Code und gibt Feedback oder ein "Approve".
7. **Merge:** Nach dem Approve wird der PR in `develop` gemerged.

---

## Projektmanagement: GitHub Projects

Meistens arbeitet man agil mit einem **Kanban-Board**. Jede technische Aufgabe ist ein **Issue**.

### Board-Struktur

- **Backlog:** Alle Ideen und künftigen Aufgaben.
- **Todo:** Aufgaben für den aktuellen Sprint.
- **In Progress:** Aktuell in Bearbeitung (maximal 1-2 Karten pro Person).
- **In Review:** PR ist offen, wartet auf Feedback.
- **Done:** Feature ist im `develop` gemerged und getestet.

---

## 📊 Bewertungsmatrix (Professionalität)

| Kriterium           | Exzellent (A)                              | Akzeptabel (C)                      |
| ------------------- | ------------------------------------------ | ----------------------------------- |
| **Git Historie**    | Sauberer Graph, aussagekräftige Messages.  | "Fix", "Update", "Test"-Messages.   |
| **Zusammenarbeit**  | Konstruktive Reviews, keine "Ego-Merges".  | Merges ohne Review oder PR.         |
| **Automatisierung** | Nutzung von PR-Templates & GitHub Actions. | Rein manuelle Prozesse.             |
| **Projektstand**    | Board spiegelt Echtzeit-Status wider.      | Board wird nur vor Abgabe gepflegt. |

---

### Ressourcen

- [GitHub Glossar](https://www.google.com/search?q=https://docs.github.com/de/get-started/quickstart/github-glossary)
- [Effective Pull Requests](https://www.google.com/search?q=https://docs.github.com/de/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests)
- [rock teh Prototype - Git - Versionskontrolle ...](https://rock-the-prototype.com/softwareentwicklung/git-versionskontrolle-fuer-moderne-softwareentwicklung/)
