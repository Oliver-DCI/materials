# React Frontend & Backend Integration

Heute bauen wir unser **Frontend** auf und verbinden es mit unserem **Backend**. Wir nutzen einen modernen Tech-Stack, der auf Geschwindigkeit, Sicherheit und klare Struktur optimiert ist.

## 🛠 Unser Tech-Stack

- **Framework:** [React](https://react.dev/) (via [Vite](https://vitejs.dev/))
- **Runtime:** [Bun](https://bun.sh/) (extrem schneller Package Manager & Runtime)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Routing:** [React Router Dom](https://reactrouter.com/)
- **API-Anfragen:** [Axios](https://axios-http.com/)

---

## Lernziele für heute

1.  **Grundstruktur aufsetzen:** Ein modulares Projekt-Setup verstehen.
2.  **Authentication Flow:** Login-Daten sicher verarbeiten und speichern.
3.  **State Management:** Den User-Status global mit dem `AuthContext` verwalten.
4.  **Security:** Routen vor unbefugtem Zugriff schützen.

---

## 1. Setup & Installation

Zuerst erstellen wir unseren Projektordner und initialisieren das Projekt.

```bash

# 1. Frontend-Client mit Vite & Bun initialisieren
# Wähle im Menü: React -> TypeScript
bun create vite client
cd client
bun install

# 2. Notwendige Pakete installieren
bun add tailwindcss @tailwindcss/vite react-router-dom axios lucide-react
```

---

## 2. Konfiguration

### Vite & Tailwind v4 (`vite.config.ts`)

Wir registrieren das Tailwind-Plugin in der Vite-Konfiguration:

```tsx
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

### CSS Setup (`src/index.css`)

Leere die Datei und füge nur die neue v4-Direktive hinzu:

```css
@import "tailwindcss";
```

---

## 3. API & Umgebungsvariablen

Erstelle eine `.env` Datei im `client`-Ordner:

```bash
VITE_API_URL=http://localhost:4000/api
```

### Zentrale API-Instanz (`src/services/api.ts`)

**Warum Axios Interceptors?** Wir möchten nicht bei jedem Request manuell den Token mitschicken. Der Interceptor "fängt" jede Anfrage ab und fügt den Authorization-Header automatisch hinzu.

```tsx
import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

export const api = axios.create({
  baseURL: BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

---

## 4. Das Herzstück: AuthContext

**Warum brauchen wir das?**
Stellt euch den `AuthContext` wie das "Gedächtnis" eurer App vor. Ohne ihn müsste jede Komponente (Header, Profil, Todo-Liste) das Backend einzeln fragen: _"Wer ist gerade eingeloggt?"_.
Der Context stellt diese Information **global** bereit. Wenn sich der User einloggt, erfahren es alle Komponenten gleichzeitig.

### Aufgaben im AuthContext:

1.  **Types definieren:** Klare Regeln für Rollen (`admin`, `user`) und User-Daten.
2.  **Status verwalten:** `token`, `user` und `role` im State halten.
3.  **Persistence:** Daten im `localStorage` speichern, damit der Login beim Refresh nicht verschwindet.

---

## 5. Security: Protected Routes

Hier schützen wir unsere App. Wir brauchen diese Komponente, um zu verhindern, dass ein Gast einfach die URL `/admin` eingibt und Zugriff erhält.

Erstelle `src/components/ProtectedRoute.tsx`:

```tsx
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

type ProtectedRouterProps = {
  children: React.ReactNode;
  allowedRoles?: ("admin" | "user" | "viewer")[];
};

const ProtectedRoute = ({ children, allowedRoles }: ProtectedRouterProps) => {
  const { token, role } = useAuth();

  // ## 1. Wenn kein Token da ist -> Ab zum Login!
  if (!token) return <Navigate to="/login" replace />;

  // ## 2. Wenn Rollen gefordert sind, die der User nicht hat -> Zurück (oder zur Home)
  if (allowedRoles && !allowedRoles.includes(role!)) {
    return <Navigate to="/" replace />;
  }

  // ## 3. Alles okay? Dann zeige die geschützte Seite.
  return <>{children}</>;
};

export default ProtectedRoute;
```

---

## Axios

"Axios ist eine Drittanbieterbibliothek, die HTTP-Anfragen vereinfacht und zuverlässiger macht. Obwohl die Funktion `fetch()` im Browser integriert ist, vereinfacht Axios einige Vorgänge, wie beispielsweise das automatische Parsen von JSON und eine übersichtlichere Fehlerbehandlung."[2]

## 📝 Unsere Aufgaben

1.  **Struktur:** Erstelle die Ordner `components`, `context`, `layouts`, `pages`, `services` und `utils`.
2.  **AuthContext:** Implementiere den `AuthProvider` und den Custom Hook `useAuth`.
3.  **Routing:** Konfiguriere deine Routen in `lib/routes.tsx`. Nutze die `ProtectedRoute` für den Bereich `/todo` und `/admin`.
4.  **Login-Test:** Baue das Login-Formular und verbinde es mit der `login`-Funktion aus dem Context. Prüfe in den DevTools (Network-Tab), ob der Token vom Backend kommt!

---

## Links zum Lesen

1. [Using Axios with React](https://hostman.com/tutorials/using-react-with-axios/)
2. [How to Fetch API Data in React Using Axios](https://www.freecodecamp.org/news/how-to-fetch-api-data-in-react-using-axios/)
