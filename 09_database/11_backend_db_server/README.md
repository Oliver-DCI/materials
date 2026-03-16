# 🚀 Backend Wiederholung & Einstieg in Datenbanken

## Express + Sequelize + Bun + TypeScript + PostgreSQL

Heute machen wir einen **sehr wichtigen Schritt in eurer Backend-Reise**.
Bis jetzt könnt ihr bereits[..](../../06_bep/05_express-routing-organisation/README.md)

✅ Server erstellen

✅ Routes schreiben

✅ Controller Struktur verstehen

✅ Authentifizierung bauen

✅ Validation und Error-Handling einsetzen

👉 **Heute kommt ein neues, sehr wichtiges Thema dazu:**

⭐ Arbeiten mit einer **echten Datenbank**.

Das bedeutet:

- Daten speichern (nicht mehr nur im RAM)
- Relations zwischen Tabellen verstehen
- Backend Architektur vollständig aufbauen

---

# 🎯 Lernziele für heute

Nach dieser Session könnt ihr:

- Backend mit **Datenbank Architektur** bauen
- MVC Struktur mit **Models erweitern**
- Eine echte REST API testen

👉 Ziel:
Am Ende habt ihr ein **kleines realistisches Backend Projekt**, das wie in einer Firma aufgebaut ist.

---

# 🧠 Was ihr bereits gelernt habt

Diese Themen nutzen wir heute wieder:

- Authentifizierung (JWT)
- Validation
- Error Handling
- Routes & Controller Pattern

👉 Heute verbinden wir alles zusammen.

---

## Ablaufplan

| Phase           | Thema                           |
| --------------- | ------------------------------- |
| Setup           | Projekt & Datenbank vorbereiten |
| Architektur     | Struktur verstehen              |
| Implementierung | Server + DB Verbindung          |
| Models          | User & Todo                     |
| Test            | Postman                         |

---

## 1. Setup

### 1.1 Projektordner & Datenbank erstellen

```bash
mkdir backend
cd backend

psql postgres
```

In PostgreSQL:

```sql
CREATE DATABASE todo_backend;
```

---

### 1.2 Module installieren

```bash
bun init -y

bun add express sequelize pg pg-hstore jsonwebtoken cors bcryptjs morgan express-jwt
bun add -d typescript @types/express @types/bcryptjs @types/jsonwebtoken @types/morgan @types/pg @types/express-jwt
touch .env
mkdir src
```

#### 📦 Bedeutung der wichtigsten Pakete

| Paket        | Aufgabe                   |
| ------------ | ------------------------- |
| express      | Server & Routing          |
| sequelize    | ORM → JS spricht mit SQL  |
| pg           | PostgreSQL Driver         |
| jsonwebtoken | erstell Token             |
| express-jwt  | schütz Routes             |
| bcryptjs     | Passwort Hash             |
| cors         | Frontend Zugriff erlauben |
| morgan       | Logging                   |

---

### 1.3 Projektstruktur anlegen

```text
backend/
│
├── src/
│   ├── models/        → Tabellen Definition (User, Todo)
│   ├── middleware/    → Auth Middleware
│   ├── routes/        → API Endpoints
│   ├── config/        → DB Verbindung
│   ├── lib/           → sequelize
│   ├── controllers/   → Request Logik
│   ├── types/         → TypeScript Typen
│   └── server.ts      → App Startpunkt
│
└── .env               → Umgebungsvariablen
```

👉 Diese Struktur nennt man **MVC + Layered Architecture**
Sie hilft:

- Code zu organisieren
- Fehler schneller zu finden
- Teamarbeit zu ermöglichen

---

## 2. Projekt implementieren

Wir bauen jetzt einen **minimalen Server**, um alles zu testen.

---

### 2.1 ENV Datei erstellen

```env
# ENV schützt sensible Daten.
DB_NAME=todos_lesson
DB_USER=dein_Name
DB_PASSWORD=
DB_PORT=5432
DB_HOST=localhost
DB_DIALECT=postgres
JWT_SECRET=ein_sehr_langes_zufaelliges_wort
## Für den Port
PORT=4000

```

---

## 2.2 Server erstellen

```ts
import express from "express";

const app = express();

app.use(express.json());

app.listen(process.env.PORT, () => {
  console.log("Server läuft 🚀");
});
```

---

## 2.3 Datenbank Verbindung

Wir verbinden Backend mit PostgreSQL.
→ Sequelize verbindet
→ Tabellen können erstellt werden
→ API kann Daten speichern

```ts
// Kopiere die Datei aus dem vorigen Unterrichtstage
import { Sequelize } from "sequelize";
import pg from "pg";
//...
```

Server startet

---

## 2.4 Models aus vorherigen Tagen übernehmen

Heute verwenden wir:

- User Model
- Todo Model

👉 Unterschied zu vorher:

Jetzt sind Models **echte Tabellen**.

---

## 🚀 2.5 Implementierung Aufgaben

## Users erstellen

- Register Route
- Login Route
- User speichern

## Todos erstellen

- Todo erstellen
- Todos anzeigen
- Todos löschen
- Todos aktualisieren

# ✅ 3. Testen mit Postman

Test Reihenfolge:

1. Todo erstellen
2. Todos anzeigen
3. User registrieren
4. Login → Token erhalten
5. Token im Header senden

👉 Jetzt seht ihr:

- Daten bleiben gespeichert
- API arbeitet realistisch

---

## 📚 Referenzen

- [NPM- Express](https://www.npmjs.com/package/express)
- [Introduction to TypeScript](https://nodejs.org/en/learn/typescript/introduction)
- [How To Set Up Sequelize TypeScript and Express Fast! (Videos)](https://www.youtube.com/watch?v=0iFf0OTEx5Q)
- [Build REST APIs in Node.js with Sequelize and Express (Complete Tutorial - Videos)](https://www.youtube.com/watch?v=J_8JwC06LTo)

---
