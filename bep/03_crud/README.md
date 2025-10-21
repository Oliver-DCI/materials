# 🌐 RESTful APIs – Tag 3: Der CRUD-Zyklus (Create, Read, Update, Delete)

## 🎯 Lernziele

1. **CRUD verstehen und anwenden:** Alle vier HTTP-Methoden (`GET`, `POST`, `PUT`/`PATCH`, `DELETE`) mit Express implementieren.
2. **UUIDs nutzen:** Eindeutige IDs (Universally Unique Identifiers) für Datenobjekte generieren.
3. **PUT vs. PATCH verstehen:** Den Unterschied zwischen vollständigem und partiellem Update kennen.
4. **Datenkonsistenz sicherstellen:** IDs in URL-Parametern und im Request-Body abgleichen.
5. **Workflow üben:** CRUD-Operationen mit einer User-Ressource umsetzen und testen.

---

## 1. 🚀 Express Server Grundstruktur

```ts
import express, { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";

const app = express();
app.use(express.json());
```

## 2 🧩 CRUD am Beispiel "User"

Wir erstellen eine kleine API mit einer `User`-Ressource:
Jeder User hat die Felder `id` (UUID), `email` und `password`.

| HTTP-Methode    | CRUD-Operation         | URL-Muster             | Beschreibung                      |
| --------------- | ---------------------- | ---------------------- | --------------------------------- |
| **GET**         | Read (Lesen)           | `/users`, `/users/:id` | Liste oder einzelnen User abrufen |
| **POST**        | Create (Erstellen)     | `/users`               | Neuen User erstellen              |
| **PUT / PATCH** | Update (Aktualisieren) | `/users/:id`           | Bestehenden User ändern           |
| **DELETE**      | Delete (Löschen)       | `/users/:id`           | User entfernen                    |

---

---

## 🖋️ 2\.1 POST – Create

- Neue User mit UUID anlegen:

```typescript
app.post("/users", (req: Request, res: Response) => {
  const { email, password } = req.body;

  const newUser = {
    id: uuidv4(),
    email,
    password,
  };

  users.push(newUser);

  return res.status(201).json({ message: "User created", user: newUser });
});
```

---

## 📖 2\.2. GET – Read

```ts
// Alle User abrufen
app.get("/users", (req: Request, res: Response) => {
  return res.status(200).json(users);
});
```

---

## 🔄 2\.3 PUT / PATCH – Update

### Unterschied

| Methode   | Zweck                    | Beschreibung                                                                  |
| --------- | ------------------------ | ----------------------------------------------------------------------------- |
| **PUT**   | Kompletter Ersatz        | Alle Felder werden neu gesetzt. Fehlende Felder → gelöscht oder Standardwert. |
| **PATCH** | Partielle Aktualisierung | Nur angegebene Felder werden geändert. Alle anderen bleiben unverändert.      |

### Beispiel (PATCH)

```ts
app.patch("/users/:id", (req: Request, res: Response) => {
  const userId = req.params.id;
  const { email, password } = req.body;

  const user = users.find((item) => items.id === id);
  if (!user) return res.status(404).json({ error: "User not found" });

  return res.json({ message: "User updated", user });
});
```

---

## ❌ 2\.4 DELETE – Löschen

```typescript
app.delete("/users/:id", (req: Request, res: Response) => {
  const userId = req.params.id;

  const index = users.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "User not found" });
  }
  users.splice(index, 1);
  return res.json({ message: "User deleted" });
});
```

---

2. **CRUD testen:** Verwende **Postman** oder **Thunder Client** (VS Code Extension):

   - `POST /users` → neuen User erstellen
   - `GET /users` → Liste anzeigen
   - `GET /users/:id` → einzelnen User abrufen
   - `PATCH /users/:id` → User aktualisieren
   - `DELETE /users/:id` → User löschen

## Zusammenfassung

- **CRUD** steht für: _Create, Read, Update, Delete_
- **RESTful APIs** nutzen **HTTP-Methoden** für diese Operationen.
- **UUIDs** gewährleisten eindeutige IDs.
- **PUT** ersetzt ganze Objekte, **PATCH** ändert nur Teile.

---

## Aufgabe
- [251021-bep-crud-sever](https://classroom.github.com/a/o34ulC9g)

## Referenz

- [How to Build a REST API with Node.js and TypeScript](https://medium.com/@holasoymalva/how-to-build-a-rest-api-with-node-js-and-typescript-3491ddd19f95)
- [TS-Node.js-...](https://dev.to/realsteveig/nodejs-and-typescript-tutorial-build-a-rest-api-with-typescript-nodejs-and-a-file-based-storage-system-2l61)

**_HTTP Statuscode_**

- [HTTP Statucode(1)](https://de.wikipedia.org/wiki/HTTP-Statuscode#Liste_der_HTTP-Statuscodes)
- [MDM- HTTP-Statuscode](https://developer.mozilla.org/de/docs/Web/HTTP/Reference/Status)
