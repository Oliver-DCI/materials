# DevOps := Development + Operations

![DevOps ](./assesst/devops_idee.png)

_Wie der Name **DevOps** enstanden ist_

## Lernziele

Du hast gelernt, wie man mit Next.js großartige Apps baut. Aber wie kommen diese Apps stabil und sicher zu deinen Nutzern? In diesem Modul lernst du:

- **Beyond Localhost:** Du verstehst, warum "Speichern" nicht das Ende der Entwicklung ist, und wie ein professioneller Release-Zyklus (vom Code bis zum Live-Gang) funktioniert.
- **Cloud-Native Hostinh mit Vercel:** Du lernst, wie du Next.js-Applikationen ohne manuelles Server-Management ("Serverless") weltweit performant bereitstellst.
- **Automatisierung (CI/CD):** Du meisterst das Zusammenspiel von GitHub und Vercel, um jede Code-Änderung automatisch zu prüfen, zu bauen und ohne Ausfallzeit zu veröffentlichen.
- **Quality Gates & Previews** Du erfährst, wie man durch automatisierte Tests und Preview-Deployments Fehler verhindert, bevor sie den Endnutzer erreichen.

---

## Was ist DevOps eigentlich?

DevOps ist keine reine Software, sondern eine Kombination aus Kulturphilosophie, **Praktiken und Tools**. Es bricht die Mauern zwischen der Softwareentwicklung (Dev) und dem IT-Betrieb (Ops) ein.

![alt text](./assesst/traditional_model.png)
_Das war früher das traditionale Arbeitsmodel_

### Der Wandel der Arbeitsmodelle

Früher arbeiteten Teams oft in Silos:

- **Das traditionelle Modell (Silos):** Entwickler schrieben den Code und "warfen" ihn über die Mauer zum Betrieb, der sich dann um die Installation kümmern musste. Fehler wurden oft erst spät entdeckt, was zu Frust und langsamen _Releases_ führte.

- **Kultur der Zusammenarbeit** In DevOps gibt es kein _"Das ist nicht mein Job"_. Das gesamte Team trägt die Verantwortung für die App – vom ersten Entwurf bis zum stabilen Betrieb.

- **Methodik:** Wir bewegen uns weg vom starren Wasserfall-Modell (monatelange Planung, ein riesiges, riskantes Release) hin zu Agilen Methoden und Continuous Delivery (viele kleine, risikoarme Updates pro Tag).

**Beispiel Bank:**

Früher dauerte ein Update bei einer Bank Monate (manuelle Sicherheitschecks, händische Server-Einrichtung). Mit DevOps geschieht dies vollautomatisch in Minuten, sobald der Code geprüft wurde.

### **Das Restaurant-Gleichnis (Next.js Vercel Edition)**

Um die Rollen im modernen Web-Development zu verstehen, hilft ein Blick in die Gastronomie:

- **Der Koch (Dev):** Du entwickelst das Next.js-Rezept auf deinem Laptop. Du entscheidest, wie das "Essen" (die App) schmeckt und aussieht.

- **Das Lager (GitHub):** Hier liegen alle Versionen deiner Rezepte sicher verwahrt. Wenn ein neues Rezept(Code-UPfate)eintrifft, wird es sofort registriert.

- **Die Hightech-Küche & Lieferdienst (Vercel):** Sobald du ein Rezept in GitHub änderst, fängt Vercel automatisch an zu _"kochen"_ (Build) und liefert das Essen sofort an die Gäste aus (_Deployment_).

- **Der Restaurant Manger (Monitoring):** Vercel Analytics und Logs sagen dir sofort, wenn ein Gast seine Bestellung nicht erhalten hat oder wenn die Küche zu langsam arbeitet, damit du sofort nachbessern kannst.

---

**Zusammengefassend**
"DevOps ist eine Kombination aus Softwareentwicklung (Dev) und Betrieb (Ops). Es ist eine Methodik der Softwareentwicklung, die darauf abzielt, die Arbeit von Entwicklungsteams und Betriebsteams zu integrieren, indem eine Kultur der Zusammenarbeit und der gemeinsamen Verantwortung gefördert wird.[3]"

Im Mittelspunkt steht die **Optimierung von Prozessen und Schnittstellen**. Durch die Automatisierung von Tests und Deployments (CI/CD) eliminieren wir menschliche Fehler und machen den gesamten Software-Lebenszyklus effizienter, schneller und sicherer.

### was macht ein DevOps-Engineer?

Ein _DevOps-Engineer_ ist der Architekt der Pipeline und der Brückenbauer zwischen Code und Betrieb. Seine Aufgabe ist es, den Weg des Codes zum Nutzer so reibungslos wie möglich zu gestalten. Er implementiert:

1. **Automatisierung(Pipeles):** Er schreibt Skripte, damit Code-Änderungen automatisch getestet, gebaut und veröffentlicht werden. Manuelles Kopieren von Dateien gehört der Vergangenheit an.
   - **CI (Continuous Integration):** Fokus auf **Qualität**. GitHub Actions prüft automatisch: "_Ist der Code sauber_? _Funktionieren alle Tests_? _Darf dieser Code in den Hauptzweig?_"

   - **CD (Continuous Deployment):** Fokus auf **Verfügbarkeit**. Vercel übernimmt das Kommando: "_Der Code ist geprüft_, _ich baue die App jetzt und bringe sie in Sekunden weltweit online._"

2. **Infrastruktur as Code (IaC):** Anstatt Server mühsam von Hand in Menüs zusammenzuklicken, "schreibt" der DevOps-Engineer die Infrastruktur als Code.
   - **Der Vorteil:** Die Umgebung (Datenbanken, Cloud-Settings, Netzwerke) ist dadurch jederzeit exakt reproduzierbar, versionierbar und weniger anfällig für menschliche Fehler.

3. **Security & Compliance (DEvSEcOps):**

Sicherheit ist kein nachträglicher Check, sondern fester Bestandteil der Pipeline.

- Er sorgt dafür, dass **Secrets** (_Passwörter_, _API-Keys_) niemals im öffentlichen Code landen und automatische Scanner nach Sicherheitslücken in Bibliotheken suchen.

**Zusammenfassend:**

> DevOps integriert Teams und Technologien, um durch eine Kultur der Zusammenarbeit Software schneller, sicherer und in höherer Qualität auszuliefern. Der DevOps-Engineer sorgt dafür, dass die Werkzeuge für diesen Prozess bereitstehen.

## Der DevOps-Lebenszyklus(Infinity Loop)

In der modernen Entwicklung ist Software nie "fertig". Wir durchlaufen eine Endlosschleife, die deinen Workflow beschleunigt und die Qualität sichert. In diesem Modul nutzen wir den **Next.js-Stack**, um diesen Zyklus zu automatisieren:

![Bild](./assesst/devOps.png)

_DEr Zyklus von DevOps_

## 🔄 Der DevOps-Lebenszyklus (Infinity Loop)

In der modernen Entwicklung ist Software nie "fertig". Wir durchlaufen eine Endlosschleife, die deinen Workflow beschleunigt und die Qualität sichert. In diesem Modul nutzen wir den **Next.js-Stack**, um diesen Zyklus zu automatisieren:

### 1. Planen (Plan)

Jede Änderung beginnt mit einer Idee oder einem Bug-Report.

- **Tool:** GitHub Issues.
- **Aktion:** Wir halten die Funktionalität jedes Features und die Akzeptanzkriterien fest, bevor wir die erste Zeile Code schreiben.

### 2. Programmieren (Code)

Hier entsteht die Logik deiner Next.js App.

- **Die goldene Regel:** Arbeite **niemals direkt auf dem `main`-Branch**!
- **Aktion:** Erstelle für jedes Feature einen eigenen **Git-Branch**. So bleibt der Live-Code (`main`) immer stabil, während du experimentierst.

### 3. & 4. Prüfen & Bauen (Build & Test)

Sobald du deinen Code zu GitHub pushst, startet die automatisierte Qualitätskontrolle (**CI**).

- **Tool:** GitHub Actions.
- **Aktion:** \* **Linting:** Ein automatischer "Lehrer" prüft, ob dein Code sauber und nach Standards geschrieben ist.
  - **Testing:** Automatisierte Tests checken, ob deine Logik (z. B. ein Warenkorb) noch korrekt funktioniert.
  - **Build:** GitHub prüft, ob die Next.js App fehlerfrei kompiliert werden kann.

### 4. Bereitstellen (Release & Deploy)

In unserem Stack verschmelzen diese Schritte fast vollständig.

- **Release:** Der Code wird mit allen notwendigen Abhängigkeiten und Umgebungsvariablen für die Produktion vorbereitet.
- **Deploy:** Die Anwendung wird auf die globale Infrastruktur von Vercel hochgeladen.

### 5. Preview (Der Gamechanger)

Bevor etwas "echt" live geht, bietet Vercel einen Zwischenschritt an:

- **Aktion:** Vercel erstellt für jeden Branch automatisch eine eigene, geheime **Preview-URL**.
- **Vorteil:** Du (oder dein Team) könnt die neue Funktion im Browser testen, wie sie sich in "echt" verhält, ohne die echte Webseite zu beeinflussen.

### 6. Veröffentlichen (Merge to Main)

Wenn die Preview perfekt ist, erfolgt der finale Schritt.

- **Aktion:** Du mergest den Pull Request in den `main`-Branch.
- **Effekt:** Vercel erkennt den Merge sofort und aktualisiert die Live-Webseite für alle Nutzer weltweit innerhalb von Sekunden (**CD**).

### 7. Überwachen (Monitor)

Nach dem Release ist vor dem Release.

- **Tool:** Vercel Analytics & Speed Insights.
- **Aktion:** Wir prüfen live: Wie schnell lädt die Seite bei echten Nutzern? Gibt es Fehlermeldungen? Diese Daten fließen direkt zurück in die nächste **Planungs-Phase**.

---

> **Merke:** Dieser Kreislauf sorgt dafür, dass wir schnell neue Features liefern können, ohne Angst haben zu müssen, dass die Webseite abstürzt. Automatisierung ist hier dein bester Freund!

---

## Aufgabe

**_Clone die Aufgabe Bitte:_**

- [Aufgabe](git@github.com:dci-fw-tz-025-d01/modul_devops_basic.git)

**_Ertelle deine Aufgabe im classroom:_**

- [260413-modul-devops-basic](https://classroom.github.com/a/-X7oNXhg)

## Profi-Tipp für den Kurs

- [Git-Workflow](../02_Git_workflow/docs/git_cheat_sheet.md)
- [DevOps Tools und Konzepten](./docs/devOps_Tools_konzepten.md)
- [Main-Branch sichern](./docs/safe_main_brach.md)

---

## 🔗 Ressourcen

- [Vercel Deployment Dokumentation](https://vercel.com/docs/deployments/overview)
- [Next.js App Router Deployment Guide](https://nextjs.org/docs/app/building-your-application/deploying)
- [GitHub Actions für Einsteiger](https://docs.github.com/de/actions)

- [3. Was ist DevOps?](https://about.gitlab.com/de-de/topics/devops/)
- [8 GitHub-Praktiken, die DevOps-Ingenieuren das Leben erleichtern](https://www.linkedin.com/pulse/8-github-practices-make-life-easier-devops-engineers-uthocloud-is0jc/)
