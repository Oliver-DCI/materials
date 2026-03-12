# 🚀 Todo Fullstack Terminal

Diese Dokumentation bietet eine Übersicht über den technischen Stack und die Architektur des Projekts. Es ist als Lernressource für die Strukturierung moderner Fullstack-Applikationen gedacht.

---

## 🛠 Der Tech-Stack (Verwendete Technologien)

| Modul                   | Zweck                                                                    | Dokumentation                                          |
| ----------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------ |
| **Next.js 15**          | Das Framework für Server-Rendering und API-Routing.                      | [Next.js Docs](https://nextjs.org/docs)                |
| **Next-Auth (v5 Beta)** | Verwaltet die gesamte Authentifizierung (Sitzungen, Cookies).            | [Auth.js Docs](https://authjs.dev)                     |
| **Sequelize**           | Der ORM (Object-Relational Mapper) für die Kommunikation mit PostgreSQL. | [Sequelize Docs](https://sequelize.org)                |
| **Bcryptjs**            | Dient zur sicheren Verschlüsselung (Hashing) von Benutzerpasswörtern.    | [NPM Bcryptjs](https://www.npmjs.com/package/bcryptjs) |
| **Framer Motion**       | Bibliothek für flüssige Animationen im Frontend (z.B. Einblendeffekte).  | [Framer Motion](https://www.framer.com/motion/)        |

---

## 📁 Projektstruktur & Modul-Erklärung

### 📂 Detaillierte Ordnerstruktur

Um das Projekt zu verstehen, ist hier der "Stadtplan" des Quellcodes:

```text
src/
├── actions/             # Server-Side Logik (Next.js Server Actions)
│   ├── authActions.ts   # Registrierung, Login, Logout Logik
│   └── todoActions.ts   # CRUD-Operationen (Create, Read, Update, Delete)
├── app/                 # Next.js App-Router (Seiten & Routing)
│   ├── (admin)/         # Gruppierte Routen für geschützte Admin-Bereiche
│   ├── (auth)/          # Gruppierte Routen für Login/Register
│   ├── api/auth/        # Next-Auth API-Endpunkt ([...nextauth]/route.ts)
│   ├── layout.tsx       # Globales Layout (Navbar, Sidebar)
│   └── page.tsx         # Die Startseite (Dashboard)
├── components/          # Wiederverwendbare UI-Elemente (Buttons, Cards)
├── config/              # Konfigurationsdateien
│   └── sequelize.ts     # Sequelize Instanz-Einstellungen
├── lib/                 # Utility-Funktionen & Datenbank-Setup
│   └── db.ts            # Datenbank-Verbindung (Sequelize.sync)
└── models/              # Datenbank-Schemata (Tabellen-Definitionen)
    ├── index.ts         # Zentraler Export & Definition der Relationen
    ├── User.ts          # User-Tabelle (E-Mail, Passwort, etc.)
    └── Todo.ts          # Todo-Tabelle (Titel, User-ID Verknüpfung)

```

---

### 🔑 Konfiguration: Die `.env` Datei

Damit die App lokal läuft, müssen wir eine Datei namens `.env` im Hauptverzeichnis (Root) erstellen. Diese Datei darf **niemals** auf GitHub hochgeladen werden!

```bash
# 1. Datenbank-Verbindung (PostgreSQL)
# Format: postgres://USER:PASSWORD@HOST:PORT/DATABASE
DB_NAME=todo_lesson
DB_USER=antonio
DB_PASSWORD=
DB_PORT=5432
DB_HOST=localhost
DB_DIALECT=postgres
# 2. Next-Auth Konfiguration
# Ein zufälliger langer String zur Verschlüsselung der Sitzungen
AUTH_SECRET=ein_sehr_langer_geheimer_zufalls_string_123

# Die Basis-URL der App (Lokal meist localhost:3000)
AUTH_URL=http://localhost:3000

```

---

### 1. `/actions` (Server Actions)

Hier liegen die Funktionen, die direkt auf dem Server ausgeführt werden, wenn ein Nutzer ein Formular sendet.

- **`authActions.ts`**: Logik für Login und Registrierung.
- **`todoActions.ts`**: Logik zum Erstellen, Löschen oder Ändern von Todos.

### 2. `/app` (App Router)

Das Herzstück der Navigation und der Benutzeroberfläche.

- **`(admin)`, `(auth)**`: Gruppierte Routen für Layouts (z.B. Login-Seite vs. Admin-Dashboard).
- **`api/auth/[...nextauth]`**: Der Endpunkt, über den Next-Auth die Anmeldungen verarbeitet.
- **`layout.tsx` & `page.tsx**`: Die Struktur der Hauptseite und das globale Design.

### 3. `/lib` (Library & Konfiguration)

Zentrale Hilfsfunktionen und Datenbankverbindungen.

- **`db.ts`**: Initialisiert die Verbindung zur PostgreSQL-Datenbank. Hier wird sichergestellt, dass die Verbindung stabil bleibt.

### 4. `/models` (Datenbank-Modelle)

Definiert die "Form" deiner Daten in der Datenbank.

- **`User.ts`**: Legt fest, welche Felder ein Benutzer hat (ID, E-Mail, Passwort-Hash).
- **`Todo.ts`**: Definiert die Todo-Struktur (Titel, Status, Verknüpfung zum User).
- **`index.ts`**: Hier werden die **Relationen** (z.B. User hat viele Todos) definiert.

---

## 💡 Wie die Module zusammenarbeiten

1. **Frontend (Framer Motion)**: Das ist für animierte Oberfläche.
2. **Eingabe (Formular)**: Ein User gibt ein Todo ein.
3. **Verarbeitung (Server Actions)**: Next.js sendet die Daten sicher an den Server.
4. **Sicherheit (Bcryptjs)**: Bei der Registrierung wird das Passwort verschlüsselt, bevor es die DB erreicht.
5. **Identität (Next-Auth)**: Das System prüft bei jeder Aktion: "Ist dieser User eingeloggt?".
6. **Speicherung (Sequelize & Postgres)**: Sequelize übersetzt den Befehl in SQL und speichert das Todo dauerhaft in PostgreSQL.

---

### Tipps

- Schaut euch die **`models/index.ts`** genau an – dort wird bestimmt, wie Daten miteinander "verwandt" sind.
- Die **`middleware.ts`** (falls vorhanden) ist der Türsteher: Sie lässt niemanden ohne gültiges Cookie von Next-Auth auf die `/admin` Seiten.

**Viel Spaß beim Code**
