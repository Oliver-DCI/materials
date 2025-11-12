# Backend (Server) – Zusammenfassung & Recap (Bun + Express)

## 0. Arbeiten im Terminal

- **`touch`** → Erstellt Dateien:

  ```bash
  touch server.ts env.d.ts
  ```

- **`mkdir`** → Erstellt Ordner:

  ```bash
  mkdir db src/controllers src/routes
  mkdir -p src/{controllers,routes}
  ```

* **`echo`** → Erstellt Datei und fügt Inhalt hinzu:

  ```bash
  echo "PORT=3000 API_FRONTEND=5173" > .env
  ```

---

## Programmieren

### Array-Methoden

Diese Array Methoden haben wir für unsere Aufagbe verwendet.

| **Methode**   | **Beschreibung**                                                          | **Rückgabewert (Return)**                                                | **Beispiel**                               |
| ------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------ |
| `filter()`    | Gibt **alle Elemente** zurück, die die Bedingung erfüllen.                | Neues **Array** mit passenden Elementen (oder ein leeres Array).         | `[1,2,3,4].filter(n => n > 2)` → `[3,4]`   |
| `find()`      | Gibt **das erste Element** zurück, das die Bedingung erfüllt.             | **Ein einzelnes Element** (oder `undefined`, wenn nichts gefunden wird). | `[1,2,3,4].find(n => n > 2)` → `3`         |
| `findIndex()` | Gibt den **Index des ersten Elements** zurück, das die Bedingung erfüllt. | **Index (Zahl)** oder `-1`, wenn nichts gefunden wird.                   | `[1,2,3,4].findIndex(n => n > 2)` → `2`    |
| `some()`      | Prüft, ob **mindestens ein Element** die Bedingung erfüllt.               | **Boolean** (`true` / `false`)                                           | `[1,2,3].some(n => n > 2)` → `true`        |
| `every()`     | Prüft, ob **alle Elemente** die Bedingung erfüllen.                       | **Boolean** (`true` / `false`)                                           | `[2,4,6].every(n => n % 2 === 0)` → `true` |

---

### Was ist der Unterschied zwischen synchron und asynchron?

| **Art**       | **Beschreibung**                                                                                                      | **Beispiel**                        |
| ------------- | --------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| **Synchron**  | Der Code wird **Schritt für Schritt** ausgeführt. Der nächste Befehl startet **erst**, wenn der vorherige fertig ist. | `bcrypt.hashSync(password, salt)`   |
| **Asynchron** | Mehrere Aufgaben können **gleichzeitig** laufen. Der Code wartet **nicht**, sondern führt weiter aus.                 | `await bcrypt.hash(password, salt)` |

👉 **Kurz gesagt:**

- _Synchron_ = „Warte, bis das fertig ist.“
- _Asynchron_ = „Mach weiter, während das läuft.“

### Array Methoden

### ⚙️ **Module installieren**

**Framework:** Express (für NodeJS)
**Module:** jsonwebtoken, bcryptjs, cookie-parser, uuid, morgan, cors

**Installation:**

```bash
bun add express jsonwebtoken bcryptjs cookie-parser uuid morgan cors
bun add -D @types/express @types/jsonwebtoken @types/bcryptjs
```

---

### 📦 **Module importieren und verwenden**

**Beispiel: Bcrypt und FileSystem (fs)**

```ts
import bcrypt from "bcryptjs"; // Drittanbieter
import fs from "fs"; // Eingebautes NodeJS-Modul

// Anwendung
const hashedPassword = await bcrypt.hash(klarPassword, salt); // asynchron – async & await arbeiten zusammen
const hashedPasswordSync = bcrypt.hashSync(klarPassword, salt); // synchron
```

---

## 1. Server & Grundlagen

### 1.1 **Express**

- Express ist ein minimales Framework für NodeJS.
- Dient zum Erstellen von REST-APIs.

**Beispiel:**

```ts
const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/users", ...);    // READ – Daten abrufen
app.post("/api/users", ...);   // CREATE – neuen Benutzer anlegen
app.put("/api/users/:id", ...); // UPDATE – Daten aktualisieren
app.delete("/api/users/:id", ...); // DELETE – Benutzer löschen

app.listen(port, () => console.log("Server läuft auf Port", port));
```

---

### 1.2 **Data (Pseudo-Datenbank)**

```ts
fs.writeFileSync("db.json", data);
fs.readFileSync("db.json", "utf-8");
```

---

### 1.3 **REST-APIs**

**CRUD-Prinzip:** (Create, Read, Update, Delete)

| Operation | HTTP-Methode | Beschreibung        |
| --------- | ------------ | ------------------- |
| Create    | POST         | Daten erstellen     |
| Read      | GET          | Daten lesen         |
| Update    | PUT/PATCH    | Daten aktualisieren |
| Delete    | DELETE       | Daten löschen       |

---

### 1.4 **Middleware**

- Eine Middleware ist eine Funktion, die **zwischen Request und Response** ausgeführt wird.

**Arten von Middleware:**

- **Global** → gilt für alle Routen

  ```ts
  app.use(morgan("dev"));
  app.use(express.json());
  ```

- **Router-Middleware** → nur für bestimmte Routen

  ```ts
  app.use("/api/users", userRouter);
  ```

---

### 1.5 **Router-Organisation**

**Struktur:**

```
src/
├── routes/
│   └── usersRoutes.ts
├── controllers/
│   └── usersController.ts
└── server.ts
```

**Vorteil:**
Saubere Trennung von Routing und Logik.

---

### 1.6 **Error-Handling**

```ts
app.use((error, req, res, next) => {
  res.status(500).json({ message: error.message });
});
```

- Gibt Fehlermeldungen als JSON zurück.
- Wird am Ende aller `app.use()`-Aufrufe definiert.

---

### 1.7 **Umgebungsvariablen (.env)**

Dienen zum Speichern sensibler Daten, die **nicht im Code** stehen sollen.

**Beispiel:**

```bash
PORT=4000
JWT_SECRET=mySuperSecretKey
```

In `.gitignore` eintragen, um sie nicht hochzuladen.

**Zugriff in Bun:**

```ts
const port = Bun.env.PORT ? Number(Bun.env.PORT) : 3999;
```

---

## 2. Sicherheit im Backend

---

### 2\1 Hashing & Verschlüsselung

- **Hashing:** Einseitige Verschlüsselung (z. B. Passwörter)
- **Verschlüsselung:** Zweiseitige (beidseitige) Umwandlung – kann wieder entschlüsselt werden.

**Beispiel mit bcrypt:**

```ts
bcrypt.hash(klarPassword, salt);
bcrypt.compare(klarPassword, hashedPassword);
```

---

### 2.2 🔑 JWT (JSON Web Token)

- Aufbau: `Header.Payload.Signatur`
- Dient zur Authentifizierung von Benutzern.

**Beispiel:**

```ts
const token = jwt.sign(payload, secretKey, { expiresIn: "1h" });
res.cookie("token", token, { httpOnly: true });
```

---

### 2.3 🌐 **CORS (Cross-Origin Resource Sharing)**

Erlaubt oder blockiert API-Zugriffe von anderen Domains.

**Beispiel:**

```ts
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true, // wichtig für Cookies
  })
);
```

---

### 2.4 🍪 **Cookies**

Cookies speichern kleine Datenmengen auf dem Client (z. B. Tokens oder Sitzungsinformationen).

---

## 3. Zusammenfassung

### 🔧 **Was ist ein Server?**

Ein Server ist ein Programm, das Anfragen (**Request**) von Clients entgegennimmt, verarbeitet und Antworten (**Response**) zurücksendet.

**→ Request → Verarbeitung → Response**

---

### Aufgaben eines Servers

- Daten verarbeiten
- Sicherheit gewährleisten
- Geschäftslogik (Controller) ausführen
- Kommunikation mit der Datenbank (Lesen & Speichern)

---

### ⚙️ **Ablauf eines Requests**

1. Der Client sendet eine Anfrage:

   ```ts
   GET / api / products;
   ```

2. Der Server empfängt und prüft die Anfrage.
3. Er verarbeitet sie.
4. Er sendet eine JSON-Antwort zurück:

   ```json
   {
     "msg": "success",
     "data": [...]
   }
   ```

---

### Warum braucht man ein Backend?

Weil das Frontend allein **nicht sicher** ist – Logik, Authentifizierung und Datenverwaltung gehören ins Backend.

---

## Zusammengefasst

| **Begriff** | **Bedeutung**                                              |
| ----------- | ---------------------------------------------------------- |
| **Server**  | Programm, das Anfragen annimmt und Antworten sendet        |
| **Backend** | Logik und Datenverarbeitung hinter der Benutzeroberfläche  |
| **Client**  | Gerät oder Anwendung, die Anfragen sendet                  |
| **API**     | Schnittstelle zur Kommunikation zwischen Client und Server |

---
