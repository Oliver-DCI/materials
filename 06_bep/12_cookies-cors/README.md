# Benutzerauthentifizierung: 🍪 Cookies

![](https://blog.kakaocdn.net/dn/ba3LrG/btqCXwHGOTG/sfGri9MB09kafDjCkv1pZ1/img.png)

Bisher wurde das **JWT** direkt im **JSON-Body** zurückgegeben. Für ein sicheres Fullstack-Projekt sollte es stattdessen im **HTTP-Only Cookie** gesendet werden, um den **XSS-Schutz** zu erhöhen. Zusätzlich muss die **Cross-Origin Resource Sharing (CORS)** -Konfiguration angepasst werden, damit der Frontend-Client (auf einer anderen Domain/Port) das Cookie senden und empfangen kann.

## 1. Cookie

Cookies sind kleine Datenstücke, die von einer Website auf dem Computer des Benutzers gespeichert werden. Sie dienen dazu, **Informationen über den Benutzer zwischen verschiedenen HTTP-Anfragen zu speichern**.

- **Übertragung:** Cookies werden hauptsächlich über **HTTP-Header** zwischen dem Webserver und dem Browser ausgetauscht.

- **Anwendungsfall:** Cookies sind eng mit der **Session-Authentifizierung** (Sitzungsverwaltung) verbunden. Dabei speichert der Server den Sitzungsstatus (serverseitige Session) und sendet dem Browser lediglich eine **Session-ID** (als Cookie), um den Benutzer bei nachfolgenden Anfragen wiederzuerkennen.

### 1\.1 Prüfung des Set-Cookie Beispiels

```bash
Set-Cookie: sessionId=123456; Expires=Wed, 31 Oct 2025; Secure; HttpOnly
```

- Dieses Cookie wird im Browser gespeichert und mit jeder Anfrage an den Server gesendet.

### 1\.2 Wichtige Cookie-Attribute (Felder)

Beim Setzen eines Cookies über den `Set-Cookie`-Header kann der Server verschiedene Attribute festlegen, um dessen Gültigkeit, Verhalten und vor allem dessen Sicherheit zu steuern.

Hier ist die übersichtliche Tabelle in sauberem Markdown-Format — ideal für Unterricht oder Dokumentation:

---

### 1\.3 **Cookie-Attribute und ihre sicherheitsrelevante Bedeutung**

| **Attribut**          | **Funktion**                                                                                                | **Relevanz für die Sicherheit**                                                                                                                                                                       |
| --------------------- | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Name & Wert**       | Legt das Schlüssel-Wert-Paar fest (z. B. `jwt=Tokenwert` oder `sessionId=123456`).                          | Der eigentliche Wert, der die Authentifizierungs- oder Sitzungsinformation trägt.                                                                                                                     |
| **Expires / Max-Age** | Definiert den Zeitpunkt bzw. die Dauer, wann der Browser das Cookie löschen soll (für persistente Cookies). | Kontrolliert die Lebensdauer und verhindert, dass veraltete Token ewig gültig bleiben.                                                                                                                |
| **Secure**            | Weist den Browser an, das Cookie nur über **HTTPS**-Verbindungen (verschlüsselt) an den Server zu senden.   | **Essentiell:** Schützt den Token-Wert vor dem Abhören durch Man-in-the-Middle-Angriffe.                                                                                                              |
| **HttpOnly**          | Verbietet jeglichen Zugriff auf das Cookie durch clientseitiges JavaScript (z. B. über `document.cookie`).  | **Höchste Sicherheit:** Der Hauptschutz vor **Cross-Site Scripting (XSS)**-Angriffen.                                                                                                                 |
| **SameSite**          | Kontrolliert, ob und wann der Browser das Cookie bei **Cross-Site-Anfragen** mitsenden darf.                | **Schutz vor Cross-Site Request Forgery (CSRF):** Gängige Werte sind:<br> - `Strict` → nur bei gleichem Ursprung<br> - `Lax` → Standard, sicherer Kompromiss<br> - `None` → erfordert `Secure: true`. |

---

Hier ist deine überarbeitete, klar strukturierte und didaktisch reduzierte Version – **kompakt, verständlich und ideal für Unterricht oder Präsentation**:

---

### 1\.4 Sicherheit & Cookies

- Cookies mit dem Flag **`HttpOnly`** sind ein sicherer Ort, um sensible Daten (z. B. Tokens oder Sitzungs-IDs) zu speichern.
- Trotzdem muss man vorsichtig sein: unsichere Cookies können leicht missbraucht werden.

---

## ⚙️ **Typische Anwendungen**

- **Authentifizierung & Sessions**
- **Tracking** von Benutzerverhalten
- **Einstellungen speichern**

  - z. B. Sprache, Theme, Zeitzone, Layout

---

## 👁️ **Tracking-Cookies (Beispiel)**

Cookies können dein Verhalten über Webseiten hinweg verfolgen:

1. Facebook speichert eine `sessionId` im Browser.
2. Du besuchst eine andere Seite (z. B. ZooPlus) mit eingebettetem Facebook-Tracker.
3. Der Tracker liest den Session-Cookie.
4. Facebook erhält Informationen über dein Verhalten.

---

## 🔐 **Login-Prozess mit Cookies** (Work-flow)

1. Nutzer meldet sich an.
2. Der Server erstellt eine **Session** und sendet sie als Cookie (`res.cookie()`).
3. Der Browser speichert das Cookie automatisch.
4. Bei jeder Anfrage wird das Cookie an den Server gesendet → Benutzer bleibt eingeloggt.

**Nachteil:**
Dieser Ansatz ist anfällig für **CSRF-Angriffe (Cross-Site Request Forgery)**.

---

## ShortCuts

|                             |                                                                |
| --------------------------- | -------------------------------------------------------------- |
| Cookies setzen              | `res.cookie('user', 'John')`                                   |
| Cookies setzen mit Optionen | `res.cookie('user', 'John', { httpOnly: true, secure: true })` |
| Cookies lesen               | `const user = req.cookies.user;`                               |
| Cookies löschen             | `res.clearCookie('user');`                                     |

## 2 🌐 **CORS – Cross-Origin Resource Sharing**

### Was ist CORS?

CORS ist ein **Sicherheitsmechanismus** im Browser, der **kontrolliert**, ob eine Website auf Ressourcen einer anderen Domain zugreifen darf.

**Beispiel:**

`http://my-shop.com` → Anfrage an → `http://api.backend.com`

---

### ⚙️ **Warum ist CORS nötig?**

## Der Browser erzwingt die **Same-Origin Policy (SOP)**. CORS ist der erlaubte Weg, diese SOP **kontrolliert** zu lockern. Ohne CORS könnten bösartige Websites ungehindert Daten von privaten Servern (z.B. der Bank des Benutzers) abrufen.

### 🧩 **Wie funktioniert es?**

Bei sogenannten **"komplexen" Anfragen** (z.B. `POST`, `PUT`, `DELETE` oder Anfragen mit benutzerdefinierten Headern) sendet der Browser vor der eigentlichen Anfrage eine Preflight-Anfrage (**HTTP** `OPTIONS`) an den Zielserver.

- Der **Server** antwortet mit speziellen Headern, z. B.:

  - `Access-Control-Allow-Origin`: Welche Domains dürfen zugreifen
  - `Access-Control-Allow-Methods`: **Erlaubte HTTP-Methoden** (z.B. GET, POST)
  - `Access-Control-Allow-Credentials`: Erlaubt Cookies oder Auth-Daten

---

### 🔐 Kern Zusammenfassung

| Zweck                  | Erklärung                                                                                                                                                |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Schutzmechanismus**  | Verhindert ungewollte, unsichere Zugriffe zwischen verschiedenen Domains(Ursrprünge)                                                                     |
| **Server entscheidet** | Nur die vom Server **explizit erlaubt**e Domains und Methoden erhalten ZUgriff                                                                           |
| **Wichtig für Auth**   | **Unverzichtbar**, wenn wir das JWT sicher im **HTTP-Only** **Cookie** speichern und übertragen wollen (`credentials`: `true` ist dafür zwingend nötig). |

---

Möchtest du dazu auch eine **kleine Grafik**, die zeigt, wie eine CORS-Anfrage (Browser → Server → Antwort) abläuft?

## Referenz

- [npm - cookie-parser ](https://www.npmjs.com/package/cookie-parser)
- [Express - cookie-parser](https://expressjs.com/en/resources/middleware/cookie-parser.html)
- [Was ist ursprungsübergreifende gemeinsame Nutzung von Ressourcen?](https://aws.amazon.com/what-is/cross-origin-resource-sharing/)
- [Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)
