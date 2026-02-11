# Next.js Projekt auf Vercel veröffentlichen

Vercel ist der Erfinder von Next.js, weshalb das Deployment hier besonders einfach ist (Frontend und Backend werden in einem Schritt als „Serverless Functions“ bereitgestellt).

## Projektstruktur (Standard Next.js)

Bei Next.js liegen Frontend und Backend (API-Routes) normalerweise im selben Projekt.

```bash
  my-nextjs-app/
├── src/
│   ├── app/          # (App Router) Frontend-Seiten
│   └── app/api/      # Backend / API-Endpunkte (Express-Ersatz)
├── public/           # Statische Dateien
├── next.config.ts    # Next.js Konfiguration
├── package.json
└── .env.local        # Umgebungsvariablen

```

---

## 1. Umgebungsvariablen (`.env`)

Next.js unterscheidet strikt zwischen Client- und Serverseite.

- **Frontend-Variablen:** Müssen mit `NEXT_PUBLIC_` beginnen, um im Browser verfügbar zu sein.
- **Backend-Variablen:** Ohne Präfix (sicher, nur auf dem Server verfügbar).

**Beispiel `.env.local`:**

```env
# Nur Server (Datenbank, Secrets)
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/dbname
JWT_SECRET=dein_super_geheimnis

# Client & Server
NEXT_PUBLIC_API_URL=https://deine-app.vercel.app/api

```

---

## 2. Datenbank-Verbindung (MongoDB)

Da Vercel **Serverless Functions** nutzt, muss die Datenbankverbindung effizient verwaltet werden (Caching der Verbindung), um zu viele gleichzeitige Logins zu vermeiden.

**`src/lib/db.ts`**

```ts
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error("Bitte definiere MONGODB_URI in der .env");
}

let cached = (global as any).mongoose || { conn: null, promise: null };

export async function connectToDatabase() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI).then((m) => m);
  }
  cached.conn = await cached.promise;
  return cached.conn;
}
```

---

## 3. API-Endpunkt (Backend)

Anstelle von Express nutzt Next.js API Routes.

**`src/app/api/login/route.ts`**

```ts
import { connectToDatabase } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  await connectToDatabase();
  const body = await request.json();

  // Beispiel: Cookie setzen (Next.js Way)
  const response = NextResponse.json({ message: "Erfolgreich" });

  response.cookies.set("token", "dein-jwt-token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 24, // 1 Tag
  });

  return response;
}
```

---

## 4. `package.json` Anpassung

Vercel erkennt Next.js automatisch. Die Standard-Scripts reichen aus:

```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint"
}

```

---

## 5. Deployment auf Vercel (Schritt für Schritt)

Vercel bietet die beste Integration für Next.js laut [Vercel Dokumentation](https://vercel.com/docs/frameworks/nextjs).

1. **Repository pushen:** Lade deinen Code auf GitHub, GitLab oder Bitbucket hoch.
2. **Vercel Dashboard:** Gehe auf [vercel.com](https://vercel.com/) und klicke auf **"Add New" > "Project"**.
3. **Import:** Wähle dein Repository aus.
4. **Konfiguration:**

- **Framework Preset:** Next.js (wird automatisch erkannt).
- **Root Directory:** `./` (falls dein Projekt im Hauptordner liegt).
- **Build Command:** `npm run build` (Standard).
- **Output Directory:** `.next` (Standard).

5. **Environment Variables:**

- Füge hier alle Variablen aus deiner `.env` hinzu (z. B. `MONGODB_URI`).

6. **Deploy:** Klicke auf **"Deploy"**.

---

## Vorteile gegenüber Render/Netlify für Next.js:

- **Server Side Rendering (SSR):** Funktioniert "out-of-the-box".
- **Edge Functions:** Extrem schnelle API-Antwortzeiten weltweit.
- **Image Optimization:** Vercel optimiert Bilder automatisch für bessere Performance.
- **Zero Config:** Kein separates Backend-Deployment nötig, da `/api` automatisch als Serverless Functions skaliert werden.

### MongoDB Hinweis:

Vergiss nicht, im **MongoDB Atlas Dashboard** unter "Network Access" die IP-Adresse `0.0.0.0/0` (Zugriff von überall) zu erlauben, da Vercel dynamische IP-Adressen verwendet.

## Referenz

- [Vercel](https://vercel.com/)
- [The database for dynamic, demanding software](https://www.mongodb.com/)

---

<div align="center">
  <a href="../README.md">⬅️ Go home 🏠</a>
</div>

---