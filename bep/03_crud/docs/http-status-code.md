### HTTP-Statuscodes

**HTTP-Statuscodes** sind dreistellige Zahlen, die von einem Server als Antwort auf eine Client-Anfrage (z.B. in einem Webbrowser) gesendet werden. Sie zeigen an, ob die Anfrage **erfolgreich** war und wie der Server sie **verarbeitet** hat.

Sie sind in **fünf Klassen** unterteilt, die jeweils mit einer anderen Ziffer beginnen und einen allgemeinen Bedeutungsbereich definieren:

- **1xx (Information):** Die Anfrage wird verarbeitet.
- **2xx (Erfolg):** Die Anfrage wurde erfolgreich empfangen, verstanden und akzeptiert.
- **3xx (Umleitung):** Weitere Maßnahmen sind erforderlich, um die Anfrage abzuschließen (z.B. Umleitung auf eine andere URL).
- **4xx (Client-Fehler):** Die Anfrage enthält schlechte Syntax oder kann nicht erfüllt werden (z.B. $404$ **Nicht gefunden**).
- **5xx (Server-Fehler):** Der Server konnte eine scheinbar gültige Anfrage nicht erfüllen (z.B. $500$ **Interner Serverfehler**).

Die Codes sind entscheidend für die **Fehlerbehebung** und das **Verständnis des Kommunikationsflusses** im Web.

---

![http-statuscode](../assets/status-code.png)

### Statuscode

Das sind die gänggige Statuscodes, die öfter in der Implementiurung von Routes verwendet werden.

| Statuscode | Kategorie             | Bedeutung                              |
| ---------- | --------------------- | -------------------------------------- |
| **1xx**    | **Information**       |                                        |
| 100        | Continue              | Anfrage kann fortgesetzt werden        |
| **2xx**    | **Erfolg**            |                                        |
| 200        | OK                    | Anfrage erfolgreich                    |
| 201        | Created               | Ressource erfolgreich erstellt         |
| 204        | No Content            | Keine Rückgabeinhalte                  |
| **3xx**    | **Umleitung**         |                                        |
| 301        | Moved Permanently     | Dauerhaft verschoben                   |
| 302        | Found                 | Temporär verschoben                    |
| 304        | Not Modified          | Keine Änderung seit letzter Anfrage    |
| **4xx**    | **Client-Fehler**     |                                        |
| 400        | Bad Request           | Ungültige Anfrage                      |
| 401        | Unauthorized          | Authentifizierung erforderlich         |
| 403        | Forbidden             | Zugriff verweigert                     |
| 404        | Not Found             | Ressource nicht gefunden               |
| 429        | Too Many Requests     | Zu viele Anfragen                      |
| **5xx**    | **Server-Fehler**     |                                        |
| 500        | Internal Server Error | Unerwarteter Serverfehler              |
| 502        | Bad Gateway           | Ungültige Antwort vom anderen Server   |
| 503        | Service Unavailable   | Server überlastet                      |
| 504        | Gateway Timeout       | Zeitüberschreitung beim anderen Server |
