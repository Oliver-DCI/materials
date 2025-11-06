# Backend(Server) – Zusammenfassung & Recap (Bun + Express)

---

## 🖥️ **0. Arbeiten am Terminal**

- **`touch`**: Damit kann man Dateien erstellen.
  ```bash
  touch server.ts env.d.ts
  ```
- **`mkdir`**: Damit Ordner erstellen
  ```ts
   mkdir  db src/controllers src/routes
   mkdir -p src/ {controllers, routes}
  ```
- **`echo`**: Damit kann man eine Datei erstellen und noch Inhalt darin hinzufügen
  ```bash
  echo "PORT=300 API_FRONTEND=5173" > .env
  ```

### ⚙️ Module installieren

**Framework**: Express for NodeJS
**Module**: jsonwebtoken, bcryptjs, cookie-parser, uuid, morgan, cors

- wie kann man diese Module installieren?
  ```bash
  bun add jsonwebtoken  bcryptjs                   # nur Javascript
  bun add -D @types/jsonwebtoken @types/bcryptjs   # Dies verwenden wir während der Entwicklung
  ```

### 📦 Module importieren und verwenden

**Am Beispiel Bcrypt und FileSystem**:

```ts
import bcrypt from "bcryptjs".    // Drittanbieter
import fs from "fs".              // Das ist ein Modul vom NodeJS

// Anwenden
const hashedPassword = await bcrypt.hash(klarPassword, salt);  // asynchron: async & await arbeietn Hand und Hand
const hashedPassword =  bcrypt.hashSync(klarPassword, salt);  // syncron


```

---

## 🚀 **1. Server & Grundlagen**

### 1.1 **Express**

- Express ist ein minimales Framework für NodeJS
  - `const userRouter =  Router()`
  - `const app =  express()`
- Wir können mit Express eine REST-API erstellen.
- Anwendung:

  ```ts

  app.use(cors());   //
  app.use(express.jsosn()) //

  app.get(...) // Read, Daten einlesen
  app.post()   // Create, ein neuer Benutzer anlegen
  app.put(...) // Update, Daten aktualisieren
  app.delete(...) // Delete, ein Benutzer löschen

  app.listen(port, ()=> console.log(".....", port))
  ```

---

### 1.2 **Data (Pseudo-Datenbank)**

```ts
fs.writeFileSync(....)
fs.readFileSync(...)
```

---

### 1.3 **REST-APIs**

**CRUD-Prinzip:**: z.B.: `api/users/`

- *C*reate -> `post`
- *R*ead -> `get`
- *U*pdate -> `put`oder `patch`
- *D*elete -> `delete`

---

### 1.4 **Middleware**

- Funktion, die zwwischen **Request** und **Response** steht.
- Welche Art von Middlewares haben wir kennengelernt?
  - **Global**: gilt für alle Routen in Express-JSON
    `app.use(morgan("dev))`
    `app.use(express.json())`
  - **Router**
    ` app.use("api/users/ userRouter)`

---

### 1.5 **Router-Organisation**

- `express.Router()` → Mini-App für Routenmodule.
- Struktur:

  ```
  src/
  ├── routes/
  │   └── usersRoutes.ts
  ├── controllers/
  │   └── usersController.ts
  └── server.ts
  ```

- Vorteil: Übersichtliche Trennung von Logik und Routing.

---

### 1.6 **Error-Handling**

```ts
app.use((error, req, res, next)=> {.....})
```

- Es gibt uns eine Fehlermeldung als JSON zurück

---

### 1.7 **Umgebungsvariablen (.env)**

- Damit vermeiden wir, unsere sensible Daten nicht hochladen, hierfür speichern wir die sensible Daten in der Datei `.env`
- **Beispiele**:
  ```bash
  ## im Hauptverzeichnis speichern
  PORT=4000
  JSON_WEBTOKEN_KEY=mamair-adios-amigos
  ```
- In der `.gitignore`-Datei sollen wir sie eintragen

- Wie kann man in Bun diese Datei ansprechen(Zugreifen)?

  ```ts
  // server.js
  const port = Bun.env.PORT ? Number(Bun.env.PORT) : 3999;
  ```

---

## **2. Sicherheit im Backend**

---

### 🔢 **Hashing & Verschlüsselung**

- **Hashing**:Einseitige Datenverschlüsselung
- **Verschüsselung** Zweiseitige Verschlüsselung
- Typische Bibliothek:
  ```ts
  bcrypt.hash(klarPassword, salt);
  bcrypt.compare(klarPassword, hashedPassword);
  ```

---

### 🔑 **JWT (JSON Web Token)**

- `Header.Payload.Signatur`
- Wir erstellen ein Token und schicken wir unsere Payload
  `const token = jwt.sign(payload,secretKey, {expiresIn:"1h"})`
- JWT ist Token-basiert
- Wir schicken zum Localstorage(Nicht empfohlen)
- Best Praxis, wir schicken als Cookie:
  ```ts
  res.cookie("token": token : .....)
  ```

### 🌐 **CORS (Cross-Origin Resource Sharing)**

---

- Erlaubt oder blokiert API-Zugriffe von anderen Domains(Clients)
- Einrichtung:
  ```ts
  app.use(cookieParser())
  app.use(cors({
     origin: "http://localhost:5173";
     credentials: true; // WICHTIG
  }))
  ```

### 🍪 **Cookies**

---

# Zusammenfassung

## Was ist ein Server?

Ein Server ist ein Computerprogramm, das Anfragen (**Request**) von anderen Geräten (**Clients**) entgegennimmt,
vearbeitet und Antworten(**Request**) zurücksendet.

> ->Request ->Response

### Worum kümmert sich ein Sever?

- Datenverarbeiten
- Sicherheit
- um die Ganze Logik(Controller)
- um die Kommunikation mit der Datenbank (Daten holen, Daten speichern)

### Wie arbeitet/funktioniert ein Sever?

1. Ein Client schick eine Anfrage:
   ```ts
   GET / api / products;
   ```
2. Der Server empfängt die Date und prüft.
3. Er verarbeitet sie.
4. Er sendet eine Rückmeldung:

```json
{
 msg:"succesfull", ...
}
```

### Warum braucht man das Backend?

Weil das Frontend nicht sicher ist.

## 3. Zusammengefasst

| **Begriff** | **Bedeutung**                                          |
| ----------- | ------------------------------------------------------ |
| **Server**  | Programm, das Anfragen annimmt und Antworten sendet.   |
| **Backend** | Logik + Datenverabeitung hinter Benutzeroberfläche     |
| **Client**  | Gerät oder Anwendung, die Anfragen sendet/stellt       |
| **API**     | Schittstelle, über die Client und Backend kommuniziert |
