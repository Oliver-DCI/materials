# 🤖 Webhooks – Der "Digitale Klatsch-Detektor"

![...](./assest/bsp_webhoks_ecommerce.png)
_Beispiel Polling Event_

## 1. 🍼 Die Einfache Erklärung. Zauberklingel

Stell dir vor, du hast eine **Zauberklingel** an deiner Zimmertür.
Jedes Mal, wenn du dein Zimmer aufräumst (deinen Code zu GitHub schickst), drückt jemand automatisch auf diese Klingel: **DING-DONG!**

Im ganzen Haus (auf anderen Servern) wissen jetzt alle Bescheid: _"Hey, der Code ist fertig! Fangt an zu arbeiten!"_

- **Der Webhook** ist wie ein kleiner Zettel, den GitHub schreibt: _"Hallo Test-Roboter, es gibt neuen Code! Hier ist der Link, schau ihn dir an!"_

- Ohne Webhooks müsste der Test-Roboter jede Sekunde fragen: _"Bist du fertig? ... Bist du jetzt fertig? ... Und jetzt?"_. Das wäre super anstrengend.
- **Mit Webhooks** schläft der Roboter einfach, bis GitHub ihn "wachklingelt"|[...](https://docs.github.com/en/webhooks/about-webhooks).

### 1.1 **Bekannte Plattformen mit Webhook-Integration**

| Kategorie                | Beispiele                            | Typische Webhook-Events                        |
| :----------------------- | :----------------------------------- | :--------------------------------------------- |
| **E-Commerce & Payment** | **Stripe**, PayPal, Shopify          | "Zahlung erfolgreich", "Bestellung aufgegeben" |
| **Entwicklung (Git)**    | **GitHub**, GitLab, Bitbucket        | "Code wurde gepusht", "Pull Request erstellt"  |
| **Kommunikation**        | **Slack**, Discord, Microsoft Teams  | "Neue Nachricht", "Benutzer tritt Channel bei" |
| **Automatisierung**      | **Zapier**, Make (Integromat), IFTTT | "Trigger für Workflow-Start"                   |
| **CRM & Marketing**      | Salesforce, Hubspot, Mailchimp       | "Neuer Lead angelegt", "Newsletter abgemeldet" |

---

### 1.2 **Warum sind sie so verbreitet?**

Ohne Webhooks müssten Automatisierungs-Tools wie **Zapier** jede Minute bei tausenden Diensten nachfragen, ob es etwas Neues gibt. Das würde das Internet buchstäblich verlangsamen. Durch Webhooks "schläft" die Verbindung, bis tatsächlich etwas passiert.

## 2. Das Herzstück: Event-Driven Architektur

![alt text](./assest/example_webhook_ecommerce.png)
_E-Commerce Website_

---

"Webhooks dienen dazu, Daten in Echtzeit zu empfangen, anstatt eine API regelmäßig abzufragen (in regelmäßigen Abrufen), um zu prüfen, ob Daten verfügbar sind. Bei Webhooks müssen Sie Ihr Interesse an einem Ereignis nur einmalig, beim Erstellen des Webhooks, bekunden."

In DevOps arbeiten wir Ereignis-gesteuert (Event-Driven). Das bedeutet: Nichts passiert durch Zufall, sondern alles hat einen klaren Auslöser.

### 2.1 **Die Kette der Automatisierung**

![alt text](./assest/webhook_components.png)

1. **Das Ereignis (Event)** Du tippst auf deinem Rechner: `git push`. Dein Code landet bei GitHub.

2. **Der Webhook (Der Bote)** GitHub erstellt sofort ein Datenpaket (die **Payload**) und schickt es per Internet-Post (_HTTP POST_) an eine Adresse deiner Wahl.

3. **Der Empfänger (Endpoint):** Ein Server (oder morgen: GitHub Actions) empfängt die Nachricht und liest den Zettel.

### Vergleich: Theorie vs. Realität

Um das Prinzip zu verstehen, haben wir im Unterricht folgende Rollen verteilt:

| Schritt                  | Fachbegriff             | Realer Vergleich                       | Werkzeug im Unterricht |
| :----------------------- | :---------------------- | :------------------------------------- | :--------------------- |
| **Code hochladen**       | **Event** (Ereignis)    | Jemand wirft einen Brief ein.          | `git push`             |
| **Nachricht senden**     | **Trigger** (Auslöser)  | Die Post benachrichtigt den Empfänger. | **GitHub Webhook**     |
| **Inhalt der Nachricht** | **Payload** (Nutzlast)  | Der Text im Brief (JSON-Format).       | **JSON-Daten**         |
| **Zieladresse**          | **Endpoint** (Endpunkt) | Der Briefkasten des Empfängers.        | **Webhook.site**       |

---

## 3. Was haben wir gelernt?

### 3.1 Webhook.site – Unser Fenster zur Cloud

Da die Kommunikation zwischen GitHub und anderen Servern normalerweise "unsichtbar" ist, haben wir **Webhook.site** als digitales Stethoskop genutzt. Wir haben gesehen: GitHub schickt uns nicht nur ein "Hallo", sondern ein riesiges Paket an Infos (Wer hat gepusht? Welcher Commit? Welche Uhrzeit?).

### 3.2 Pull statt Push? Nein, Webhook!

Normalerweise müsste man ständig nachfragen (Polling). Webhooks kehren das Prinzip um: Der Sender meldet sich beim Empfänger. Das spart Zeit, Serverlast und Nerven.

### 3.3. Sicherheit

Wir haben das Feld **"Secret"** gesehen. In der Profi-Welt stellen wir damit sicher, dass nur GitHub uns "anklingeln" darf und keine fremden Hacker.

### **Webhook vs. Polling im Überblick**

| Merkmal             | Polling (Klassisch)                     | Webhook (Modern)                      |
| :------------------ | :-------------------------------------- | :------------------------------------ |
| **Prinzip**         | **Pull:** Empfänger fragt ständig nach. | **Push:** Sender liefert Daten aktiv. |
| **Effizienz**       | Hoch (viele unnötige Abfragen).         | Extrem hoch (nur bei Ereignis).       |
| **Geschwindigkeit** | Zeitverzögerung (Intervall-abhängig).   | **Echtzeit** (sofortiger Datenfluss). |
| **Ressourcen**      | Belastet Server und Bandbreite.         | Schont Ressourcen & ist skalierbar.   |
| **Aussage**         | „Gibt es schon was Neues?“              | **„Hier ist das Ergebnis!“**          |

---

> **Fazit:** Während Polling mühsames "Nachhaken" ist, sind Webhooks die effiziente Direktverbindung für moderne, ereignisgesteuerte Systeme.

---

## 4. Ausblick auf Tag 5: GitHub Actions

Am Montag ersetzen wir unseren passiven Briefkasten (Webhook.site) durch eine **echte Fabrik**: **GitHub Actions**.

GitHub Actions ist wie ein Ohr, das direkt in GitHub eingebaut ist. Sobald der Webhook intern "klingelt", passiert folgendes:

1.  **Virtueller Computer:** Ein kleiner Roboter-PC fährt hoch.
2.  **Code-Check:** Er lädt sich deine Dateien runter.
3.  **Qualitäts-Check:** Er startet automatisch **Vitest** (Tag 3).
4.  **Feedback:** Er markiert deinen Commit mit einem grünen Haken ✅ oder einem roten Kreuz ❌.

---

## Warum ist das für uns wichtig?

Wenn du Webhooks verstehst, verstehst du die **"Nervenbahnen"** des Internets.

**Das Pizza-Beispiel:**

- **Git Push:** Du bestellst eine Pizza in der App.
- **Webhook:** Die App schickt eine Nachricht an den Drucker in der Pizzeria.
- **GitHub Action:** Der Drucker spuckt den Zettel aus, der Koch sieht ihn und fängt sofort an zu backen.
- **Resultat:** Du musst nicht alle 5 Minuten im Laden anrufen – die Pizza kommt automatisch, weil die Nachricht (der Webhook) den Prozess gestartet hat.

---

### Referenz

- [Über Webhooks - GitHub](https://docs.github.com/en/webhooks/about-webhooks)
- [Webhooks erstellen](https://docs.github.com/en/webhooks/using-webhooks/creating-webhooks)
- [Webhook-Ereignisse und Nutzdaten](https://docs.github.com/en/webhooks/webhook-events-and-payloads)
- [GitHub: Creating Repository Webhooks](https://www.youtube.com/watch?v=ej7RC1tgepQ)
- [Webhook.site](Webhook.site)

**Videos**

- [n8n Webhooks: Vollständiges Tutorial (Deutsch)](https://www.youtube.com/watch?v=tbb9G8SpheM)
- [Webhooks for Beginners – From Polling to Real‑Time Events](https://www.youtube.com/watch?v=bXY7899m6M8)
