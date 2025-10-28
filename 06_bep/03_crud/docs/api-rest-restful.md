## API, Web Service & REST – kompakte Erklärung mit Beispielen

Eine **API** (**A**pplication **P**rogramming **I**nterface) ist eine **Schnittstelle** oder ein **Vertrag** zwischen zwei Software-Teilen. Sie legt fest, **wie Programme miteinander sprechen dürfen** – also **welche Daten** angefragt oder gesendet werden können.
➡️ _Beispiel:_ Eine Wetter-App nutzt die **OpenWeatherMap API**, um aktuelle Temperaturen von einem Server abzurufen.

Ein **Web Service** ist eine API, die **über das Internet** funktioniert. Er verwendet meist das **HTTP-Protokoll**, das auch Webseiten nutzt.
➡️ _Beispiel:_ Dein Browser sendet eine Anfrage an `https://api.github.com/users/octocat`, um Infos über einen GitHub-Nutzer zu erhalten.

**HTTP-Statuscodes** zeigen, **ob eine Anfrage erfolgreich war**:

- `200 OK` → alles funktioniert
- `404 Not Found` → angeforderte Ressource existiert nicht
- `500 Internal Server Error` → Serverfehler

[Mehr darüber lesen](./http-status-code.md)

**REST** (**Representational State Transfer**) ist ein **Architekturstil** für Web Services. Er definiert **Prinzipien für einfache, skalierbare Kommunikation** im Web.
REST nutzt die **HTTP-Methoden**, um mit Daten (Ressourcen) zu arbeiten:

- `GET` → Daten abrufen
- `POST` → neue Daten anlegen
- `PUT` → bestehende Daten aktualisieren
- `DELETE` → Daten löschen

Ein Dienst, der diese Regeln befolgt, heißt **RESTful Web Service** und bietet eine **RESTful API** an.
➡️ _Beispiel:_ Eine Online-Bibliothek bietet unter `https://api.library.com/books` alle Bücher als JSON-Daten an.

Daten werden dabei häufig im leicht lesbaren **JSON**-Format ausgetauscht, z. B.

```json
{
  "title": "Clean Code",
  "author": "Robert C. Martin"
}
```

**Warum ist das wichtig?**
APIs und REST sind die **Grundlage moderner Webentwicklung**. Sie ermöglichen, **Funktionen anderer Dienste** (z. B. **PayPal-Zahlungen**, **Google Maps**, **Slack-Nachrichten**) in eigene Anwendungen zu integrieren – **ohne alles selbst zu programmieren**.

**Warum HTTP?**
HTTP ist **einfach, standardisiert und weltweit verständlich**. Es macht die Kommunikation zwischen Programmen **schnell, flexibel und zuverlässig**, egal welche Programmiersprachen oder Systeme beteiligt sind.

---

## Referenz
