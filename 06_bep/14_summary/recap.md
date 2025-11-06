# 🔐 **Quiz: Sicherheit im Backend mit Express + Bun**

---

### 1. Was ist der Zweck von Hashing im Backend?

A) Daten in einer Datenbank speichern.
B) Daten verschlüsseln, damit man sie später wieder entschlüsseln kann.
C) Daten einseitig unkenntlich machen, z. B. für Passwörter ✅
D) Daten komprimieren, um sie schneller zu übertragen.

---

### 2. Was ist der Hauptgrund dafür, dass ein Benutzerpasswort im Backend gehasht und nicht im Klartext gespeichert wird?

A) Damit Hacker es leicht lesen können.
B) Um die Sicherheit zu gewährleisten, selbst wenn die Datenbank gestohlen wird. ✅
C) Damit das Passwort komprimiert wird, um Speicherplatz in der Datenbank zu sparen.
D) Um zu überprüfen, ob das Passwort die Mindestanforderungen an die Länge erfüllt.

---

### 3. Was ist ein „Salt“ beim Hashing?

A) Ein Zusatzstring, der vor dem Hash angehängt wird, um gleiche Hashes zu vermeiden. ✅
B) Ein Passwort-Generator
C) Eine JSON-Datei mit Passwörtern
D) Eine Middleware in Express

---

### 4. Was ist der Hauptunterschied zwischen Hashing und Verschlüsselung?

A) Hashing dient der Vertraulichkeit (Verbergen des Inhalts), während Verschlüsselung der Datenintegrität (Prüfen auf Manipulation) dient.
B) Hashing ist nur für Passwörter geeignet, während Verschlüsselung nur für Datenbankfelder verwendet wird.
C) Hashing ist immer umkehrbar, da es einen geheimen Schlüssel verwendet, während Verschlüsselung irreversibel ist.
D) Hashing ist Ein-Weg-Prozess, während Verschlüsselung ein zwei-Wege-Prozess ist. ✅

---

### 5. Wofür wird ein JSON Web Token (JWT) genutzt?

A) Zum Verschlüsseln von Dateien
B) Zum Authentifizieren und Autorisieren von Benutzern ✅
C) Zum Speichern von CSS-Styling
D) Zum Komprimieren von HTTP-Anfragen

---

### 6. Was enthält ein JWT-Token?

A) Nur den Benutzernamen
B) Header, Payload, Signature ✅
C) Nur das Passwort
D) Nur Cookies

---

### 7. Warum ist CORS (Cross-Origin Resource Sharing) wichtig im Backend?

A) Es dient dazu, alle Anfragen, die nicht von einem Browser stammen, zu blockieren.
B) Es erlaubt oder verbietet Zugriffe von anderen Domains. ✅
C) Es blockiert alle HTTP-Anfragen
D) Es wird verwendet, um die Struktur und Validität des JSON-Request-Bodys zu überprüfen.

---

### 8. Was passiert, wenn CORS nicht richtig konfiguriert ist?

A) Der Backend-Server sendet automatisch einen `HTTP-Statuscode 500` Internal Server Error.
B) Die Anfrage wird vom Browser aus Sicherheitsgründen blockiert und in der Konsole wird ein CORS-Fehler angezeigt. ✅
C) Die Antwortdaten werden zwar empfangen, können aber nicht von JavaScript verarbeitet werden.
D) Das Token wird automatisch erneuert.

---

### 9. Wozu dienen Cookies im Backend?

A) Zum Speichern von temporären Daten im Browser (z. B. JWT oder Session-ID). ✅
B) Zum Verschlüsseln von HTML-Dateien.
C) Zum Hashen von Passwörtern.
D) Zum Starten des Servers.

---

### 10. Welche Kombination von Attributen macht Cookies in einer Express-Anwendung am sichersten gegen gängige Web-Angriffe (wie XSS und CSRF)?

A) Die Attribute`httpOnly: true`, `secure: true`, `sameSite: "lax"`.✅
B) Das Speichern aller sensiblen Cookie-Daten ausschließlich im localStorage des Browsers.
C) Die Verwendung von res.send() anstelle von res.cookie() zur Übertragung.
D) Cookies im Frontend verschlüsseln.
