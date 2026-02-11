# 📝 Fullstack Todo App – Einführung in Next.js

Willkommen zu deinem ersten Fullstack-Projekt mit **Next.js**! In dieser App lernen wir, wie man eine moderne, sichere und datenbankgestützte Anwendung baut, ohne einen separaten **Backend-Server** (wie Express oder NestJS) aufsetzen zu müssen.

## 1. 🎯 Motivation & Ziele

Die meisten Web-Apps bestehen aus einem **Frontend** (UI) und einem **Backend** (API + Datenbank). Traditionell musstest du zwei separate Projekte verwalten.
**Next.js ändert das:** Es vereint beide Welten in einem einzigen Framework.

**Lernziele dieses Projekts:**

- **Fullstack-Integration:** Verstehen, wie Frontend und Backend in Next.js verschmelzen.
- **Authentifizierung:** Sicheres Login-System mit **NextAuth** und Passwort-Hashing via **bcrypt**.
- **Datenbank-Management:** Arbeiten mit **Mongoose** und MongoDB für persistente Daten.
- **Moderne Datenverarbeitung:** Einsatz von **Server Actions** anstelle von klassischen API-Endpunkten.

---

## 2. Tech-Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Sprache:** [TypeScript](https://www.typescriptlang.org/)
- **Datenbank:** [MongoDB](https://www.mongodb.com/) mit [Mongoose](https://mongoosejs.com/)
- **Authentifizierung:** [NextAuth.js](https://next-auth.js.org/)
- **Sicherheit:** [bcrypt](https://www.npmjs.com/package/bcrypt) (Hashing von Passwörtern)
- **Icons:** [Lucide-React](https://lucide.dev/)

---

## 3. 💡 Das Konzept: Warum kein separater Server?

Eine der häufigsten Fragen ist: _"Wo ist mein Express-Server?"_. In Next.js nutzen wir das Konzept der **Serverless Functions** und **Server Actions**.

### 3.1 Was sind Server Actions?

Server Actions sind **asynchrone Funktionen**, die direkt auf dem Server ausgeführt werden. Du kannst sie in deinen React-Komponenten wie eine normale Funktion aufrufen, aber der Code darin hat direkten Zugriff auf deine Datenbank.

**Die Vorteile:**

1. **Keine API-Endpunkte schreiben:** Du musst kein `fetch('/api/todo')` mehr schreiben und dich um JSON-Serialisierung kümmern.
2. **Direkte Datenbank-Anbindung:** Du kannst Mongoose- /Sequelize-Befehle direkt in der Action ausführen.
3. **Type Safety:** Da alles in einem Projekt liegt, teilt sich das Frontend die Typen (Interfaces) direkt mit dem Backend.
4. **Sicherheit:** Da die Funktion nur auf dem Server existiert, können sensible Daten (wie DB-Passwörter oder bcrypt-Logik) niemals im Browser des Nutzers eingesehen werden.

---

## 📂 Projektstruktur (Highlights)

- `src/actions/`: Enthält die gesamte Geschäftslogik (Create, Update, Delete). Hier passiert die "Server-Magie".
- `src/app/api/auth/`: Die Zentrale für NextAuth und die Authentifizierungs-Konfiguration.
- `src/models/`: Hier definieren wir unsere Datenstruktur für MongoDB (Schemas).
- `src/components/`: Wiederverwendbare UI-Elemente wie Buttons, Formulare und die Navbar.

- [Mehr darüber lesen](./docs/ordner_struktur.md)

## 🛠 Installation & Setup

1. **Repository klonen & Abhängigkeiten installieren:**

```bash
bun install  # oder npm install

```

2. **Umgebungsvariablen (`.env.local`):**
   Erstelle eine Datei im Hauptverzeichnis und füge deine Zugangsdaten hinzu:

```env
MONGODB_URI=dein_mongodb_link
NEXTAUTH_SECRET=ein_sehr_sicherer_schlüssel
NEXTAUTH_URL=http://localhost:3000

```

3. **Entwicklungsserver starten:**

```bash
bun dev

```

---

## 🔒 Sicherheitshinweis

In diesem Projekt nutzen wir **bcrypt**, um Passwörter zu "hashen". Wir speichern niemals Passwörter im Klartext in der Datenbank!

- **Registrierung:** Passwort + Salz -> Hash -> Datenbank.
- **Login:** Eingegebenes Passwort wird mit dem Hash verglichen.

---

## Projekt Deployen bei Vercel

[Mehr darüber lesen](./docs/deployment.md)

## Andere Links

- [NextAuth.js -Authentication for Next.js](https://next-auth.js.org/)
- [Next.js getServerSession](https://next-auth.js.org/configuration/nextjs)
