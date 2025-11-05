# Cookies & Cors

## Ziele

- Cookie-Parser installieren und an dem Server anmelden

```ts
import cookieParser from "cookier-parser";
app.use(cookieParser());
```

- CORS korrekt Einstellen für Cookie-basierte Auth (Browser ↔ API)

```ts
    import cors from "cors"
     const API_FRONTEND = process.env.API_FRONTEND;// CORS: erlaubt Credentials (Cookies) und nur die definierte Origin
   app.use(
    cors({
    origin: API_FRONTEND,
    credentials: true, // sehr wichtig für Cookies
  })

  //  Server public/index.html
  app.use(express.static(path.join(__dirname, "public")));
);
```

- Login: Server setzt HttpOnly JWT-Cookie

- Frontend: `fetch(..., credentials: "include")`

```js
// einloggen
   const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials:"include",


// ### GET User: LoadUser
     async function loadUserData() {
        try {
          const res = await fetch("/api/users/me", {
            method: "GET",
            credentials: "include", // sendet Cookies automatisch mit
          });

//
//##  GET AllUsers
   const res = await fetch("/api/users", {
            method: "GET",
            credentials: "include", // Cookie mitsenden
          });

```

- Auth-Middleware liest Token aus Cookie

- Frontend: Logout löscht Cookie

```js
try {
          await fetch("/api/auth/logout", {
            method: "POST",
            credentials: "include", // wichtig, um Cookie zu löschen
          });
          window.location.href = "/index.html";

```

- Backend: Cookie Löschen

```ts
try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });
    res.json({ message: "Logged out" });
```

- Am Ende: Nutzer wird nach Login zur Profilseite geleitet

```js
// ⏳ kurze Verzögerung (1 Sekunde) und dann weiterleiten
setTimeout(() => {
  window.location.href = "/profile.html";
}, 1000);
```

## Module Installieren

```bash
bun add cors cookie-parser
bun add -D @types/cors @types/cookie-parser

```

##
