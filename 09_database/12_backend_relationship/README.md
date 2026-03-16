# 📝 Fullstack Todo-App: Backend Guide

Willkommen zum Backend-Projekt! Diese API verwaltet Benutzer und deren Aufgaben. Wir nutzen **Node.js, Express, Sequelize (PostgreSQL)** und **JWT** für die Sicherheit.

---

## 🏗️ 1. Die Architektur: Warum 3 Controller?

Wir folgen dem **Separation of Concerns** Prinzip. Jeder Teil der App hat genau eine Aufgabe:

- **`authController` (Der Türsteher):** Verwaltet den Zugang. Registrierung neuer User und Login (Ausstellung von JWT-Tokens).
- **`userController` (Die Personalabteilung):** Verwaltet Profile. Admins können hier User-Listen einsehen; User können ihr eigenes Profil bearbeiten.
- **`todoController` (Die Fachabteilung):** Hier liegt die eigentliche Logik. Erstellen, Bearbeiten, Löschen und Anzeigen von Aufgaben.

> **Vorteil:** Der Code bleibt wartbar, sicher und skalierbar. Änderungen am Login beeinflussen nicht die Todo-Logik.

---

## 🛡️ 2. Middleware & Error-Handling (Die unsichtbaren Helfer)

Ein Request fließt wie durch eine Pipeline, bevor er den Controller erreicht:

### Die Middlewares

1. **`authMiddleware`**: Prüft, ob ein gültiger Token im Header mitgesendet wurde. Wenn ja, wird der User an den Request angehängt (`req.user`).
2. **`roleMiddleware`**: Prüft, ob der User die nötigen Rechte hat (z. B. `admin`), um auf sensible Daten zuzugreifen.

### Der zentrale Error-Handler

Anstatt in jedem Controller Fehler mühsam selbst an das Frontend zu senden, nutzen wir einen globalen Handler.

- **Ablauf:** Tritt ein Fehler auf, rufen wir `next(error)` auf.
- **Vorteil:** Das Frontend erhält immer eine konsistente Fehlermeldung im gleichen Format.

#### `res.status().json()` vs. `throw CreateHttpError()`

- **`res.status().json()`**: Der Controller antwortet sofort selbst. (Wie ein Verkäufer, der dir direkt sagt: "Haben wir nicht").
- **`throw CreateHttpError()`**: Der Controller meldet ein Problem an die Zentrale (Error-Handler), die dann eine offizielle Antwort schickt. **(Best Practice!)**

---

## 🚀 3. Test-Workflow: Vom Login zum Request

Um geschützte Routen (z. B. `/todos/me`) zu testen, musst du dich ausweisen.

### Schritt A: Login (Schlüssel holen)

1. Sende einen **POST** an `/api/auth/login`.
2. Body (JSON): `{ "email": "user1@test.com", "password": "UserPassword123!" }`
3. **Kopiere den `token**` aus der Antwort.

### Schritt B: Token hinterlegen (Schlüssel benutzen)

1. Wähle deine Ziel-Route (z. B. `GET /api/todos/me`).
2. Im **Thunder Client / Postman**: Reiter **Auth** -> **Bearer Token**.
3. Füge den Token dort ein.

---

## 📍 4. Wichtige Endpunkte (API-Referenz)

| Methode  | Endpunkt               | Zugriff    | Zweck                               |
| -------- | ---------------------- | ---------- | ----------------------------------- |
| **POST** | `/api/auth/login`      | Öffentlich | Login & Token erhalten              |
| **GET**  | `/api/todos/me`        | User       | Eigene Aufgaben anzeigen            |
| **GET**  | `/api/todos`           | **Admin**  | Alle Aufgaben (global) sehen        |
| **GET**  | `/api/users`           | **Admin**  | Liste aller User anzeigen           |
| **GET**  | `/api/users/:id/todos` | **Admin**  | Todos eines bestimmten Users prüfen |
| **PUT**  | `/api/users/me`        | User/Admin | Profil aktualisieren                |

---

## 🎓 5. Fehler-Codes verstehen (HTTP Status)

| Code        | Bedeutung      | Typische Ursache                                                 |
| ----------- | -------------- | ---------------------------------------------------------------- |
| **200/201** | OK / Created   | Erfolg!                                                          |
| **400**     | Bad Request    | Validierungsfehler (z. B. Titel zu kurz oder Passwort unsicher). |
| **401**     | Unauthorized   | Du hast keinen oder einen ungültigen Token.                      |
| **403**     | Forbidden      | Du bist eingeloggt, hast aber keine Admin-Rechte.                |
| **404**     | Not Found      | Diese ID existiert nicht in der Datenbank.                       |
| **500**     | Internal Error | Ein Bug im Server-Code.                                          |

---

## 🧪 6. Test-Szenarien

1. **Sicherheitstest:** Versuche als normaler User die Route `GET /api/users` aufzurufen. Erhältst du ein **403 Forbidden**?
2. **Validierungstest:** Versuche ein Todo ohne Titel zu erstellen. Erhältst du ein **400 Bad Request** mit einer Nachricht von Sequelize?
3. **Identitätstest:** Versuche ein Todo zu löschen, das einem anderen User gehört. Lässt dein Controller das zu oder blockt er es ab?

---

Soll ich dir noch ein kurzes Beispiel-Snippet für den `centralErrorHandler` erstellen, damit die Studis sehen, wie die Fehler "gefangen" werden?
