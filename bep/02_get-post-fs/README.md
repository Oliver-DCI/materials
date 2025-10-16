# RESTful APIs Tag 2: Erstellung und Speicherung mit POST

## 🎯 Lernziele

- **Recap** Wiederholung: Funktionsweise von GET und GET /:id
- **Post** Pseudo Datenbank
- **Post** Verstehen, wie neue Daten vom Client zum Server gesendet werden und wie der Server diese verarbeitet.

## 1\. Einführungin die Datenverarbeitung: GET vs POST (Austauschprinzipien)

In der **Web**-Entwicklung kommunizieren **_Server_** und **_Clients_**(Browser) ständig
über das **HTTP**-**_Protokoll_**.

### 1\.1 GET (Daten abrufen - Lesen 📖)

- Die **GET-Methode** wird verwendet, um **Daten vom Server abzurufen** und zu lesen
- Der Server sendet eine Anfrage und erwartet eine Ressource oder eine Liste von Ressourcen.
- **GET**-**_Anfragen_** dürfen **_keinen Body_** enthalten. Alle notwendigen Informationen zur Identifizierung (z.B. **_ID_**) stehen im **URL-Pfad** (Params) oder **_Query Params_**.
  Identifizierung (z.B. **_ID_**)

### 1\.2 POST (Daten erstellen - Schreiben ✍️)

- Wird verwendet, um eine **_neue Ressource auf dem Server zu erstellen_**.

- Der Client sendet die neuen Daten **_im Body_** der Anfrage an den Server.

- Der Server antwortet in der Regel mit dem **_Statuscode 201 Created_** und dem neu erstellten Objekt (inklusive der vom Server vergebenen **_ID_**).

## 2\. Die Post-Anatomie: (Der Request Body)

Wenn ein Client neue Daten senden möchte, muss er diese Daten **_im Body der HTTP-Anfrage_**(über Postman, Thunder Client, Insomnia, etc) verpacken. Es gibt verschiedene Formate, aber im Kontext moderner APIs verwenden wir fast ausschließlich **_JSON_**.

### 2\.1 Datenformate für `POST`

- **JSON (JavaScript Object Notation):** Der Standard in **_RESTful APIs_**. Leichtgewichtig und einfach zu lesen.

```json
{
  "email": "test@test.de",
  "password": "xke!ybedkll3i8HJL%&"
}
```

- **URL**-**_encoded_** **_form-data_** (historisch, oft für Webformulare)

- **XML** (eher veraltet)

### 2\.2 `express.json()` warum brauchen wir das?

Wenn eine **POST**-**_Anfrage_** den Server erreicht, sieht der Server den Body nur als einen **_rohen String_** oder Datenstrom.

**Ohne express.json():**

Der Server sieht den JSON-String: '{"email":"test@test.de"}' und kann nicht direkt darauf zugreifen. `req.body` wäre `undefined`.

- **`express.json()`** ist eine Middleware (Software, die zwischen Anfrage und Route läuft).

- Sie fängt die Anfrage ab, liest den rohen **JSON**-**_String_** aus dem **Body**, **parst** ihn in ein echtes JavaScript-Objekt und hängt dieses Objekt an **_`req.body`_** an.

**`express.json()`- einschalten**

Express muss zuerst konfiguriert werden, um JSON Daten zu lesen und zu verarbeiten.

```ts
// ## Ganz am Anfang des Projekts setzen
app.use(express.json());
```

## 3\. Implementierung einer POST-Route (Schritte)

Die Implementierung erfordert drei Schritte: Validierung, Erstellung und Speicherung.

1. **Route definieren und Daten empfnagen**

Der Endpunkt lauscht auf die **POST-Methode** auf der Hauptressource `/users` und holt die geparsten Daten aus req.body.

```ts
app.post("/api/users", (req: Request, res: Response) => {
  const newUserData = req.body
}
```

2. **Validieren(Prüfen auf vollständigkeit):**
   Wir prüfen, ob die notwendigen Felder (**_email_** und **_password_**) vorhanden sind. Fehlen sie, senden wir Status 400 (`status(400`) und brechen ab.

```ts
if (!newUser.email || !newUser.password) {
  return res.status(400).json({
    message: "E-Mail und Passwort sind für die Erstellung erforderlich.",
  });
}
```

3. **Erstellen: ID zuweisen und `User`-Objekt finalisieren**

Wir erstellen das finale **_User-Objekt_**, indem wir die `ID` selber generierte bzw. hinzufügen, **eindeutige ID** hinzufügen.

```ts
const newUser: User = {
  id: nextId++,
  email: newUserData.email,
  password: newUserData.password,
};
```

4. **Speichern: Daten persistieren**

Das neu erstellte Objekt wird dem In-Memory-Array hinzugefügt und dann in die Datei geschrieben, um die Daten dauerhaft zu speichern.

```ts
users.push(newUser);
saveUsers(users);
```

5. **Antwort: 201 Created**

Der Server bestätigt die erfolgreiche Erstellung, indem er den **Status 201** und das neu erstellte Objekt (inklusive der zugewiesenen ID) zurückgibt.

```ts
return res.status(201).json(newUser);
```

---

### 4\. Daten testen: $\text{POST}$-Anfrage senden

Dieser Abschnitt zeigt, wie man die **POST**-Anfrage zum Erstellen eines neuen $\text{Users}$ sowohl über die Kommandozeile (**cURL**) als auch über eine grafische Oberfläche **Postman** testet.

#### 4\.1 Über cURL (In der Kommandozeile) 💻

**cURL** ist ein mächtiges Kommandozeilen-Tool. Wir müssen die Methode **-X\ POST**, den **JSON**-Header -H und die eigentlichen Daten (**-d**) angeben.

```bash
curl -X POST \
  http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{ "email": "max.mustermann@mail.de", "password": "geheim_password" }'
```

#### 4\.2 Über Postman (Grafische Oberfläche) 🖱️

**Postman** vereinfacht die Erstellung des **HTTP**-Anfrage.

1.  **Methode:** Auf **POST** setzen.

2.  **URL:** Die Endpunkt-Adresse eingeben, z.B. `http://localhost:3000/users`.

3.  **Body-Setup:**

    - Klick auf den Tab **Body**.
    - Wähle die Option **raw**.
    - Im Dropdown-Menü rechts daneben (neben **raw**) wähl **JSON**.

4.  **JSON-Body eingeben:**
    Geben Sie die Daten, die an den Server gesendet werden sollen, direkt ein:

    ```json
    {
      "email": "many.muster@gmail.de",
      "password": "super_geheim_78"
    }
    ```

5.  Klicke **Send** und überprüf den Status (**201 Created**) und den **Response Body** (der sollte den neuen **User** samt zugewiesener **ID** enthalten).

---

**Beispiel**

![alt text](./assets/post-by-potsman.png)

---

## Aufgabe

- [251016-bep-rock-paper-scissors](https://classroom.github.com/a/FQjtFgO3)

## Referenz

- [The postman vs Code extension](https://marketplace.visualstudio.com/items?itemName=Postman.postman-for-vscode)
- [express](https://expressjs.com/)
- [How to set up TypeScript with Node.js and Express](https://blog.logrocket.com/express-typescript-node/)
