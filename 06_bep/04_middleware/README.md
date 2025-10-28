# Middleware in Express

![alt text](./assets/imiddleware.png)

---

In der Softwareentwicklung bezieht sich Middleware auf eine Art von Software, die sich zwischen verschiedenen Anwendungen oder Systemkomponenten befindet, um die Kommunikation und den Datenaustausch zu erleichtern.

## 1\. Was ist Middleware?

In **Express** ist **Middleware** eine Funktion, die **zwischen** dem Empfang einer **HTTP**-Anfrage und der finalen Routenbehandlung liegt. Man kann sich Middleware als eine **Bearbeitungskette** (Pipeline) vorstellen, die jede Anfrage durchlaufen muss, bevor sie die Zielroute erreicht.

Alle Middleware-Funktionen in **Express** haben Zugriff auf:

1.  Das **_Anfrageobjekt_** (`req`)
2.  Das **_Antwortobjekt_** (`res`)
3.  Die Funktion, die zur **_nächsten_** Middleware oder zur finalen Route aufruft (`next`).

Die Middleware kann:

- `den Request lesen oder verändern`
- `etwas prüfen oder vorbereiten`
- `oder den Rquestfluss unterbrechen, falls ein Fehler vorliegt`

### 1\.1 Hinzufügen von Middleware

Middleware-Funktionen werden der **Express**-Anwendung mithilfe von `app.use()` oder spezifisch für eine **HTTP**-**_Methode_** (`app.get`, `app.post`) hinzugefügt.

Es gibt 2 Typen von Middleware:

1. **Globaler Middleware**
2. **Routen Middleware**

---

### 1\.2 Die next()-Funktion: Der Kettenmechanismus

Die Funktion **`next()`** ist der wichtigste Bestandteil jeder Middleware, die die Verarbeitung nicht beendet.

- **Zweck:** **`next()`** übergibt die Kontrolle der Anfrage an die **nächste** Funktion in der Middleware-Kette oder an die **finale Route**.

- **Wichtigkeit:** Wenn eine Middleware ihre Arbeit abgeschlossen hat, **muss** sie entweder `res.send()` /`res.json()` aufrufen, um die Antwort zu senden, **oder** `next()` aufrufen, damit die Anfrage die nächste Stufe erreicht.

- **Achtung:** Wird weder **`res`** gesendet noch **`next()`** aufgerufen, bleibt der **Request** **hängen** (**Timeout**).

**Beispiel:** Eine einfache Log-Middleware

```ts
function loggerMiddleware(req: Request, res: Response, next: NextFunction) {
  // ## 1. liest die Anfrage
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);

  next();
}
```

#### 1\.2\.1 Reihenfolge der Middleware

> Client → LoggerMiddleware → AccessMiddleware → Controller → Response

---

### 1\.3 Warum ist Middleware unverzichtbar? (Zweck)

Middleware ermöglicht es, den Code **modular**, **wiederverwendbar** und **sauber zu halten**, indem sie zentrale Aufgaben von der eigentlichen Geschäftslogik trennt.

| Anwendung             | Erklärung & $\text{CRUD}$-Relevanz                                                                                           | Beispiel                                                                      |
| :-------------------- | :--------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------- |
| **Datenverarbeitung** | Parsen und Umwandeln des $\text{Request\ Body}$ in ein lesbares **JS**-Objekt. **Absolut notwendig für POST, PATCH und PUT** | `app.use(express.json())`;`                                                   |
| **Authentifizierung** | Überprüfen der Anmeldedaten (`E-Mail`,`Passwort`). Findet der **Login** statt, bevor die eigentliche Route aufgerufen wird.  | Überprüfung eines **Bearer\ Token** im **Header**.                            |
| **Autorisierung**     | Prüfen, ob der authentifizierte **User** die Rechte für diese Aktion hat (z.B. nur **Admins** dürfen **User** löschen).      | `if (!req.user.isAdmin) return 403`;`                                         |
| **Validierung**       | Prüfen der **Post**-Datenstruktur auf Vollständigkeit und Typen, bevor die Daten gespeichert werden.                         | Prüfen, ob **`req.body.email`** ein gültiger **String** ist.                  |
| **Sicherheit**        | Schutz vor Überlastung ($\text{Rate\ Limiting}$) oder $\text{CORS}$ (**Cross-Origin Resource Sharing**).                     | `app.use(rateLimit({ ... }))`;`                                               |
| **Fehlerbehandlung**  | Zentrale Abfangen von Laufzeitfehlern (**_500 Internal Server Error_**).                                                     | **Spezielle Fehler-Middleware** mit vier Argumenten: `(err, req, res, next)`. |

---

## 1\.4 Anwendung: User-Validierung (Konkret)

Wir können eine Middleware erstellen, die prüft, ob die **User**-Daten vollständig sind, bevor sie die **POST**-Route erreicht.

### 1\. Die Validierungs-Middleware definieren

```ts
// ## 1. Middleware zum Prüfen der User-Daten
const validateUser = (req: Request, res: Response, next: NextFunktion) => {
  const { email, password } = req.body;

  if (!email || !password) {
    // ## 2. Hier sendet die Middleware die Antwort und beendet die Kette!
    return res
      .status(400)
      .json({ message: "Fehler: E-Mail und Passwort sind erforderlich." });
  }

  //  ## 3. Wenn die Daten OK sind, an die nächste Funktion  übergeben
  next();
};
```

### 2\. Die Middleware in der Route verwenden

Wir fügen die Middleware als **zweites Argument** in die **POST**-Route ein:

```ts
app.post("/users", validateUser, (req: Request, res: Response) => {
  // ## Dieser Code wird nur ausgeführt, wenn validateUser() erfolgreich next() aufgerufen hat.

  const newUser = { id: uuidv4(), ...req.body };
  users.push(newUser);
  saveUsers(users);

  return res.status(201).json(newUser);
});
```

Wenn die Validierung fehlschlägt, wird der **_`400`_**-Fehler gesendet, und der Code in der finalen Route wird **nicht** ausgeführt. Die Middleware hat die Kette unterbrochen.

## Referenz

- [What is Middleware?](https://medium.com/code-beyond/what-is-middleware-87a5bb68e581)
- [Building a Node.js/TypeScript REST API, Part 1: Express.js](https://www.toptal.com/express-js/nodejs-typescript-rest-api-pt-1)
- [Middleware: Erklärung und Anwendung](https://www.ionos.de/digitalguide/server/knowhow/middleware/)
