# Sichere Authentifizierung im Backend mit JWT

**Ziele**

### 1. Verständnis

- Was ist ein **JSON Web Token (JWT)** ist und welche Rolle es
  in modernen Zustandlosen **Authentifizierung** spielt.
- Authentifizierung- und Authorisierungs-Flow kennen

### 2. Anwendung

- **Anwendung:** wie ein Server ein JWT signiert und warum diese Signatur für die Integrität des Tokens entscheidend ist.
- **Vergleichen** die Vorteile von JWTs gegenüber traditionellen Cookie-basierten Sitzungen(Sessions)
- Übertragungswege eines Tokens Kennenlernen (`Authorization`: `Bearer`)

![JWT](https://jwt.io/_next/image?url=https%3A%2F%2Fcdn.auth0.com%2Fwebsite%2Fjwt%2Fintroduction%2Fdebugger.png&w=1920&q=75)

---

## 1. SON Web Token (JWT)

### 1\.1 JWT beim Alltag

**Alltagsvergleich, JWT-Verhalten im Freizeitpark**

**Stellt dir vor, du gehts in einem Freizeitpark :**

- Beim Eingang kaufst du ein Ticket, gibst deinen (**_Namen, E-Mail_**) und
  bezahlst.
- Du bekommst ein **_Armband mit QR-Code_**;, das ist dein **\_JWT (Token)**.
- Wenn du drin bist, musst du dich **_nicht mehr ausweisen_**, also, du zeigst einfach dein Armband (**_Token_**).
- Der **_Scanner an der Tür_** prüft, ob dein QR-Code **_gültig und nicht abgelaufen_** ist.

- **_JWT_** steht für **_JSON Web Token_**. Es handelt sich um ein kompaktes, URL-sicheres Format zur Übertragung von sicheren und kompakten Informationen zwischen zwei Parteien – zum Beispiel zwischen **_Client_** und **_Server_**.

- Diese Informationen sind in Form eines **_digitals signierten Tokens_** gespeichert, also als **_zufälliger String_**, der von Servern erzeugt und vom Client gespeichert und verwendet wird. Damit verifizierbar und vertraunswürdig.  
  **_In unserem Beispiel:_** Der Token enthält keine sensible Daten direkt(z.B. Password), nut ID und E-mail.

---

### 1\.2 JSON Web Token (JWT)- Die Struktur

Ein **JSON Web Token (JWT)** ist in seiner kompakten Form eine Zeichenkette, die aus drei durch Punkte (.) getrennten Abschnitten besteht. Jeder dieser Teile ist **Base64Url-kodiert** und trägt eine spezifische Funktion zur Sicherheit und zum Datentransport bei:

> AAAA.BBBB.CCCC

| Teil | Name           | Beschreibung                                                                                                                               |
| ---- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| AAAA | **_Header_**   | Beschreibt das Token selbst, insbesonder den **_Signaturalgorithmus_** (SHA256,oder RSA)                                                   |
| BBBB | **_Payload_**  | Enthält die Claims (Nutzdaten), z. B. Benutzer-ID(`sub`), Ablaufdatum(`exp`) oder Rollen. Diese daten sind kodiert und nicht verschlüsselt |
| CCCC | **_Signatur_** | Dient zur Verifizierung der Integrität und Authentizität des Tokens.                                                                       |

---

### 1\.3 **Sicherheitsmechanismus: Die Signatur**

Die Signatur **(CCCC)** ist das Herzstück der JWT-Sicherheit. Sie wird aus dem kodierten Header, dem kodierten Payload und einem **geheimen Schlüssel** (Secret bei HMAC) oder einem **privaten Schlüssel** (bei RSA/ECDSA) generiert.

- **Integritätsschutz:** Da die Signatur die beiden ersten Teile (Header und Payload) verwendet, schützt sie die Daten vor Manipulationen. Ändert jemand auch nur ein einziges Zeichen im Header oder Payload, wird die Signatur ungültig.

- **Authentizität:** Durch die Verwendung eines geheimen Schlüssels, den nur der Server kennt, kann das Backend sicherstellen, dass das Token tatsächlich von diesem Server ausgestellt wurde.

JWTs gewährleisten somit einen sicheren Datenaustausch, indem sie sicherstellen, dass die Informationen vertrauenswürdig (durch die Signatur) und unverändert sind.

- **_Informationsaustausch:_** JSON Web Tokens bieten eine gute Möglichkeit, Informationen sicher zwischen Parteien zu übertragen...[1](https://jwt.io/introduction)

---

### 1\.4 Wie funktionieren JSON Web Tokens?

![Wie funktionieren JSON Web Tokens](https://jwt.io/_next/image?url=https%3A%2F%2Fcdn.auth0.com%2Fwebsite%2Fjwt%2Fintroduction%2Fclient-credentials-grant.png&w=1920&q=75).

---

## 2\. Der JWT-Anwendungs-Flow (Kernpunkte)

1. **Login**: Prüfen -> `jwt.sign({ sub, role })` → Token zurückgeben.
2. **Client**: Token speichern (localStorage oder Cookie).
3. **GET /me**: Middleware `verifyToken()` prüft Signatur → setzt `req.user`.
4. **Route**: `readUserById(req.user.sub)` → gebe public fields zurück.
5. **Admin-Route**: prüfe `req.user.role === "admin"` (oder nach DB) → gebe alle user (ohne password) zurück.

### 2\.1 JWT beim Einloggen und

**_1. Token-Ausgabe nach Login:_**.

Nach **_erfolgreicher Authentifizierung(login)_** generiert der Server ein signiertes **JSON Web Token (JWT)**, das dem Client als Zugangsnachweis (Credential) übermittelt wird.

**_2. Sichere Übertragung(Client seitig):_**.

Bei jedem Zugriff auf geschützte API-Endpunkte muss der Client das Token im **HTTP-Header** mitsenden:

> Athorization: Bearer: `<token>`

**_3. Zustandslose Authentifizierung(Server-seitig):_**.

Der Server prüft das JWT im Header. Diese Valdierung umfasst:

- **Prüfung der Signatur** (Integrität)
- **Prüfung der Claims** (z.B. Ablaufdatum).

Ist das Token gültig, wird der Benutzer sofort als authentifiziert und autorisiert betrachtet, **ohne** dass eine zustandsbehaftete Sitzung oder eine zusätzliche Datenbankabfrage nötig ist.

**_4. Sicherheitsaspekte (Best Practices):_**.

- **Speicherort:** JWTs sollten sicher im **HTTP-Only Cookie** statt im lokalen Speicher (`localStorage`) aufbewahrt werden, um **Cross-Site Scripting (XSS)**-Angriffe zu erschweren.

- **Token-Umfang:** Enthält das JWT die notwendigen **Autorisierungs-Claims** (Rollen/Berechtigungen), spricht man von Autorisierung. Es sollte niemals vertrauliche Informationen oder unnötig große Datenmengen enthalten.

### 2\.2 JWT verwenden in Express

**_1. Installation_**

```bash
bun add jsonwebtoken
bun add -D @types/jsonwebtoken

```

## 3. JWT Autorisierung und Authentifizierung

1. **_Authentifizierung_**: Wer bist du?(**beim _Login_**)

   - Überprüfung der Identität des Benutzers
     - Durch E-mail, Benutzername und Passwort, biometrische Merkmale, Fingerabdruck
     - Multifaktor-Authentifizierung (MFA)

2. **_Autorisierung_**: Was darfst du tun?
   - Welche Aktionen der Benutzer ausführen darf?

**_Autorisierung_** ist der Prozess, der nach der Authentifizierung stattfindet und entscheidet, welche Ressourcen ein Benutzer aufrufen oder nutzen darf.

### 3\.1 Unterschied zwischen Authentifizierung & Autorisierung:

| **_Begriff_**           | **_Bedeutung_**                                                                    | **_Beispiel_**                                                                                      |
| ----------------------- | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| **_Authentifizierung_** | Prüfen, ob ein Benutzer ist, wer er vorgibt zu sein. (**_"Wer bist du?"_**)        | Ein Benutzer gibt beim Login E-Mail und Passwort ein. System prüft, ob sie gültig sind.             |
| **_Autorisierung_**     | Prüfen, ob ein authentifizierter Benutzer etwas tun darf. (**_"was darfst du?"_**) | Nach dem Login prüft das System, ob der Benutzer z. B. `admin` ist, um einen `Benutzer` zu löschen. |

### 3\.2 Rollen - (roles)

Verschiedene Rollen besitzen verschiedene Berechtigungen (**_Zugriffsrechten_**), die definieren, wie ein Benutzer oder eine Benutzergruppe mit der Anwendung interagieren darf.

- Benutzerrollen legen fest, welche Aktinen/Berechtigungen ein Benutzer im Backend darf.

**Beispiele für Rollen:**

```ts
app.delete('/foo/:id', verify, roles('admin'), (req,res) => {
    ...
})


```

---

### Zusammenfassung für Rolen und Berechtigungen

| **_Aktion_**            | **_USER_**  | **_ADMIN_** | **_VIEWER_** |
| ----------------------- | ----------- | ----------- | ------------ |
| Register                | Ja          | Ja          | Nein         |
| Login                   | Ja          | Ja          | Ja           |
| Profil ansehen          | Ja (eigene) | Ja (alle)   | Ja (eigene)  |
| Profil bearbeiten       | Ja (eigene) | Ja          | Nein         |
| Benutzer löschen        | Nein        | Ja          | Nein         |
| Neue Benutzer erstellen | Nein        | Ja          | Nein         |

### Übersicht der Endpunkte

| **_Methode_** | **_Endpoint_** | **_Beschreibung_** | **_Zugriff_**                               |
| ------------- | -------------- | ------------------ | ------------------------------------------- |
| POST          | `/register`    | Registrierung      | Öffentlich                                  |
| POST          | `/login`       | Login              | Öffentlich                                  |
| GET           | `/profile/:id` | Profil ansehen     | USER(eigenes), ADMIN(alle), VIEWER(eigenes) |
| PATH          | `/profile/:id` | Profil bearbeiten  | USER(eigenes), ADMIN(allee)                 |
| DELETE        | `/user/:id`    | Benutzer löschen   | ADMIN                                       |
| POST          | `/user`        | Benutzer anlegen   | ADMIN                                       |

### 🔒 JWT-Autorisierungs-Middleware-Workflow

Die Middleware dient dazu, **geschützte API-Endpunkte** abzusichern, indem sie die Gültigkeit des übermittelten JWTs prüft und die Autorisierung (Rollen/Berechtigungen) verifiziert, bevor die Anfrage an die eigentliche Route weitergeleitet wird.

| **Schritt**                 | **Ziel (Was)**                                                    | **Aktion (Wie)**                                                                                                                                | **Ergebnis**                                                     |
| --------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| **1. Token-Extraktion**     | Das JWT aus der Anfrage abrufen.                                  | Middleware liest das Token aus dem `Authorization: Bearer <Token>` Header aus.                                                                  | Token ist extrahiert oder fehlt.                                 |
| **2. Integritätsprüfung**   | Die Echtheit und Unverändertheit des Tokens feststellen.          | Das JWT mithilfe des geheimen Schlüssels des Servers auf Gültigkeit und Signatur prüfen.                                                        | Token ist gültig, ungültig oder abgelaufen.                      |
| **3. Fehlerbehandlung**     | Ungültige Anfragen sofort ablehnen.                               | Bei fehlendem, ungültigem oder abgelaufenem Token: Status **401 Unauthorized** senden und die Verarbeitung beenden.                             | Anfrage wird abgewiesen.                                         |
| **4. Benutzer-ID (Claims)** | Identität und Claims für nachfolgende Prüfungen verfügbar machen. | Die im Payload enthaltenen Benutzerinformationen (z. B. `user.id`, `roles`, `permissions`) dem Request-Objekt hinzufügen (`req.user = claims`). | Benutzerdaten sind für nachfolgende Middleware/Routen verfügbar. |
| **5. Weiterleitung**        | Die Verarbeitung des geschützten Endpunkts starten.               | Bei erfolgreicher Prüfung: `next()` aufrufen, um die Anfrage an die Zielroute weiterzuleiten.                                                   | Zugriff gewährt.                                                 |

### Autorisierungs-Mechanismen

Nach der grundlegenden Token-Prüfung in der Haupt-Middleware können Sie spezielle nachfolgende Middleware-Funktionen definieren, um die Autorisierung zu prüfen:

| **Middleware**          | **Zweck**                                                      | **Check**                                                                                                                                                                                  |
| ----------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `checkRole(rolle)`      | Prüft, ob der Benutzer die erforderliche Rolle besitzt.        | Vergleicht die in `req.user.roles` enthaltenen Rollen mit der erwarteten Rolle.                                                                                                            |
| `checkPermission(perm)` | Prüft, ob der Benutzer die erforderliche Berechtigung besitzt. | Vergleicht die in `req.user.permissions` enthaltenen Berechtigungen mit der erwarteten Berechtigung.                                                                                       |
| `authUser`              | Identitätsprüfung.                                             | Stellt sicher, dass das Token zu einem aktiven Benutzer gehört (wird meist in Schritt 2 implizit durchgeführt, kann aber eine zusätzliche Datenbankprüfung erfordern, z. B. auf Sperrung). |

### Fehler- und Statuscodes

- `401 Unauthorized` → kein/ungültiger Token, nicht authentifiziert.

- `403 Forbidden` → authentifiziert, aber keine Berechtigung (z. B. nicht admin).

- `404 Not Found` → Ressource (User) existiert nicht.

- `200 OK` → erfolgreiche Rückgabe (public user data).

## Referenz

## JWT

- [1 JWT](https://jwt.io/introduction)
- [JSON Web Token](https://jwt.io/)
- [How to Test JWT Authentication in Postman Like a Pro](https://medium.com/@uyanhewagetr/how-to-test-jwt-authentication-in-postman-like-a-pro-2dea7dc4e80a)
- [Was ist ein Bearer Token? Beispiel einer API Autorisierung über HTTP](https://www.predic8.de/bearer-token-autorisierung-api-security.htm)
- [Peticiones a una API con o sin autenticación desde Postman 3/4 (Bearer token)](https://medium.com/@ejoelrojas9/peticiones-a-una-api-con-o-sin-autenticaci%C3%B3n-desde-postman-3-4-bearer-token-2f9b7108d904)

## Anwendung JWT

- [Authentifizierung vs. Autorisierung: Was ist der Unterschied?](https://www.keepersecurity.com/blog/de/2023/12/26/authentication-vs-authorization-whats-the-difference/#:~:text=Was%20ist%20Autorisierung?,Unternehmens%20und%20verhindert%20unbefugten%20Zugriff.)
- [Autorisierung](https://ausbildung-in-der-it.de/lexikon/autorisierung)
- [Was sind Authentifizierung und Autorisierung? -Video](https://www.youtube.com/watch?v=eduiaq3tWL4)
- [JSON Web Token (JWT) vorgestellt](https://www.ionos.de/digitalguide/websites/web-entwicklung/json-web-token-jwt-vorgestellt/)
- [http-errors](https://www.npmjs.com/package/http-errors)
- [body-parser](https://expressjs.com/en/resources/middleware/body-parser.html)
- [JavaScript The Early Lessons: For Vs forEach Vs For Of. Loops & Iteration, Which One Is Better?](https://medium.com/@trig79/javascript-the-early-lessons-for-vs-foreach-vs-for-of-loops-iteration-which-one-is-better-b557f385045)
- [Implementing a secure password reset in Node.js](https://blog.logrocket.com/implementing-secure-password-reset-node-js/)
