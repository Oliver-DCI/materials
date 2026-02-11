### 📂 Projekt-Ordnerstruktur: Todo App

```bash
/ (Root)
├── public/                 # Statische Dateien (Logos, Icons)
├── src/
│   ├── actions/            # Serverseitige Logik (Server Actions)
│   │   ├── authActions.ts  # Login, Register, Logout Logik
│   │   └── todoActions.ts  # CRUD Operationen für Todos (Create, Toggle, Delete)
│   ├── app/                # Next.js App Router (Routing & Pages)
│   │   ├── (auth)/         # Route Group für Authentifizierung
│   │   │   ├── login/
│   │   │   │   └── page.tsx # Login Seite
│   │   │   └── register/
│   │   │       └── page.tsx # Registrierungs-Seite
│   │   ├── api/
│   │   │   └── auth/
│   │   │       └── [...nextauth]/
│   │   │           └── route.ts # NextAuth Konfigurations-Endpunkt
│   │   ├── layout.tsx      # Haupt-Layout (Navbar, Footer, Providers)
│   │   ├── page.tsx        # Startseite (Todo-Liste & Formular)
│   │   └── globals.css     # Tailwind & Globale Styles
│   ├── components/         # Wiederverwendbare UI-Elemente
│   │   ├── layout/         # Layout-Komponenten (Navbar.tsx, Footer.tsx)
│   │   ├── ui/             # Kleine Buttons/Icons (DeleteButton.tsx, LogoutButton.tsx)
│   │   ├── TodoForm.tsx    # Eingabefeld für neue Todos
│   │   ├── TodoItem.tsx    # Einzelne Zeile eines Todos
│   │   └── TodoList.tsx    # Container für die Aufgaben-Liste
│   ├── lib/                # Hilfsmittel & Konfigurationen
│   │   └── mongodb.ts      # Mongoose Datenbank-Verbindung
│   ├── models/             # Datenbank-Schemas (Mongoose)
│   │   ├── Todo.ts         # Todo Schema (title, completed, userId)
│   │   └── User.ts         # User Schema (email, password)
│   ├── types/              # TypeScript Definitionen (Interfaces)
│   │   ├── todo.ts         # ITodo & SerializedTodo Typen
│   │   └── user.ts         # User Typen
│   └── middleware.ts       # Schutz von Routen (nur für eingeloggte User)
├── .env.local              # Umgebungsvariablen (DB_URI, AUTH_SECRET)
├── next.config.mjs         # Next.js Konfiguration
├── tailwind.config.ts      # Tailwind Styling Konfiguration
└── package.json            # Abhängigkeiten (NextAuth, Mongoose, Bcrypt)

```

---

### 💡 Wichtige Erklärerung

- **`src/actions/`**: Dies ist das "neue Backend". Jede Datei hier nutzt `"use server"`, um sicherzustellen, dass die Logik niemals im Browser landet.
  - [Mehr darüber lesen](./server_funktionen.md)

- **`src/app/(auth)/`**: Die Klammern bedeuten, dass dies eine **Route Group** ist. Sie dient nur der Organisation und erscheint nicht in der URL (es heißt `/login`, nicht `/auth/login`).

- **`src/models/`** vs **`src/types/**`:

* **Models** definieren, wie die Daten in **MongoDB** aussehen.
* **Types** definieren, wie die Daten in **TypeScript** innerhalb deines Codes behandelt werden.

* **`middleware.ts`**: Dies ist der Türsteher. Er prüft, ob ein User eingeloggt ist, bevor er die Seite `/todo` betreten darf.

---

### Einordnung für dein Deployment:

- Diese Struktur ist exakt das, was **Vercel** erwartet.
- Wenn der Code so organisiert ist, wird das Deployment fast automatisch funktionieren.

---

<div align="center">
  <a href="../README.md">⬅️ Go home 🏠</a>
</div>

---