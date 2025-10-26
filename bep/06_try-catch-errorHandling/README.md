# Backend-Schultzschild Fehlerbehandlung mit bun und express

**Unsere Ziele für heute**

1.  **🛡️ Custom Errors** Erstelle standardisierte Fehlerklassen (z.B. ValidationError) mit Statuscodes.

2.  **🚦 Zentrale Middleware** Definiere die globale Express-Fehler-Middleware `((err, req, res, next))`.

3.  **🛣️ Synchrone Fehler** Wirf Fehler bei der **_Input-Validierung_** `(400 Bad Request)`.

4.  **Asynchrone Fehler** Nutze `try/catch` bei **_fetch_**- oder **Datenbank-Operationen** und leite Fehler mit `next(err)` weiter.
5.  **.🧘 Stabilität** Vermeide Server-Abstürze und liefere immer eine konsistente `4xx/5xx` **_JSON-Antwort_**.

## ![Unplash-Foto](./assest/error_404.png)

---

In jedem Programm können Fehler auftreten. Diese können durch falsche Benutzereingaben, Netzwerkprobleme oder interne Programmfehler verursacht werden.

In TypeScript (und JavaScript) wird zur Fehlerbehandlung die Anweisung **`try-catch`** verwendet und begleitet mit einem **HTTP Statuscode** mitgesendet.

```ts
try {
  // Hier Kommt der Code hin, der ausgeführt wird, wenn ein Fehler passiert, wird dieser abgefangen
} catch (err) {
  // Dieser Block wird aufgerufen, wenn ein Fehler im try-Block passiert. Hier kann man den Fehler behandeln.
  //einfache Lösung, die wir bis jetzt verwendet haben
  console.error(`Error", ${err}`);
}
```

- "**HTTP-Antwortstatuscodes** zeigen an, ob eine bestimmte HTTP-Anfrage erfolgreich abgeschlossen wurde. Die Antworten werden in fünf Klassen eingeteilt:[1]".

HTTP-Statuscodes geben an, wie eine Anfrage vom Server verarbeitet wurde. Sie sind in 5 Gruppen eingeteilt:

| Kategorie                | Bereich | Bedeutung                                | Beispiel                    | Beschreibung                               |
| ------------------------ | ------- | ---------------------------------------- | --------------------------- | ------------------------------------------ |
| Informationale Antworten | 100–199 | Anfrage erhalten, wird weiterverarbeitet | `100 Continue`              | Der Client soll mit der Anfrage fortfahren |
| Erfolgreiche Antworten   | 200–299 | Anfrage wurde erfolgreich bearbeitet     | `200 OK`                    | Alles ist korrekt verlaufen                |
| Weiterleitungen          | 300–399 | Der Client muss eine andere URL anfragen | `301 Moved Permanently`     | Ressource dauerhaft verschoben             |
| Client-Fehler            | 400–499 | Der Fehler liegt beim Client             | `404 Not Found`             | Angeforderte Ressource existiert nicht     |
| Server-Fehler            | 500–599 | Fehler auf Serverseite                   | `500 Internal Server Error` | Unerwarteter Serverfehler                  |

---

## Fehlerbehandlung - Implementation

- Ein Server-Fehlermeldung wird in dem `catch`-Block eingerichtet und sie konnte wie folgt aussehen.

![alt text](./assest/try-catch.png)

- Wenn wir viele Routen haben, wiederholt sich der catch-Block ständig.
- Die Antwort enthält immer den **HTTP-Status 500** und eine strukturierte JSON-Ausgabe.
- Ab sofort leiten wir mit **_`next(error)`_** im `catch`-Block direkt an die zentrale Fehlerbehandlung weiter.
  Dadurch wird der Fehler nicht im Handler selbst beantwortet , sondern von der **_Fehler-Middleware_**
  verarbeitet und als **_`JSON`-Format_** zurückgegeben.

  ```ts
  ...
  catch(error){
    next(error)
  }
  ```

### Fehler-Middleware

"Ein HTTP-Fehler ist eine Meldung, die ein Webserver sendet, um anzuzeigen, dass ein Problem bei der Verarbeitung einer Anfrage aufgetreten ist. Er wird durch einen HTTP-Statuscode (z. B. 404 "Nicht gefunden", 500 "Interner Serverfehler") ausgedrückt, der anzeigt, ob der Fehler vom Client (Benutzer) oder vom Server verursacht wurde. Diese Fehler können durch eine ungültige URL, eine fehlerhafte Anfrage oder Probleme auf der Serverseite entstehen"(Google).

- Die Fehler-Middleware wird ganz am Ende der Middleware-Kette implementiert.
- Der Standard-Fehlerhandler verwendet vier Argumente: `err`, `req`, `res`, und `next`.
- Wir befassen uns zuerst Mal nur auf die Syncron-Fehler.

```ts
//src/index.ts oder middleware/errorHandling.ts
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error("Server-Fehler:", err.message);
  res.status(500).json({
    message: "Interner Serverfehler",
    error: err.message,
  });
});
```

## Selbstlernen

### Was ist ein HTTP-Fehler `http-errors`?

- [http-errors](https://www.npmjs.com/package/http-errors)

### Wozu dient morgan in NPM?

- [morgan](https://www.npmjs.com/package/morgan)

## Aufgabe

- [251027-bep-try-catch-error-handling](https://classroom.github.com/a/asHMi87l)

## Referenz

**_Error handling_**

- [HTTP response status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
- [express-todos](https://amirmustafaofficial.medium.com/node-js-and-express-js-with-typescript-d4ea7e61096)
- [Behandeln Sie Fehler wie ein Profi mit Typescript](https://medium.com/@xiaominghu19922/proper-error-handling-in-express-server-with-typescript-8cd4ffb67188)
- [Wie man einen 400 Bad Request Fehler behebt (Ursachen und Lösungen)](https://kinsta.com/de/blog/400-bad-request/#:~:text=Video%20abspielen-,Was%20ist%20ein%20400%20Bad%20Request%20Fehler?,ein%20irref%C3%BChrendes%20Routing%20der%20Anfrage).)
