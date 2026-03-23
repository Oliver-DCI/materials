# 🛡️ Cybersecurity Grundlagen – Tag 2: MFA & Security Mindset

## Unsere Lernziele für heute

- **Verstehen, warum Passwörter alleine nicht mehr reichen.**
- **Implementation eines E-Mail-Verifizierungs-Flows** mit Node.js, Sequelize und Ethereal/Nodemailer.
- **Entwicklung eines Security Mindsets:** "Think like a hacker to build like a pro."

---

## 1. Das Kernproblem: Warum Validierung?

In der Security gilt das eiserne Gesetz: **Traue niemals dem User-Input.** Egal ob Formular, URL-Parameter oder Header – alles, was von außen kommt, ist potenziell schädlich. Ohne strikte Validierung öffnet ihr Tür und Tor für:

- **SQL-Injection:** Datenbank-Manipulation.
- **XSS:** Schädliche Skripte im Browser anderer User.
- **Broken Access Control:** Wenn User IDs in der URL raten (z.B. `/api/users/100`), um fremde Daten zu sehen.

---

## 2. Der MFA-Workflow (Unser Projekt heute)

Wir simulieren heute einen klassischen **Besitz-Faktor**. Der User beweist durch den Zugriff auf sein E-Mail-Postfach, dass er der rechtmäßige Besitzer des Accounts ist.

### Der Prozess-Ablauf:

1.  **Registrierung:** Der User sendet seine Daten. Das Backend erstellt den User in der DB, setzt `is_verified` aber auf `false`.
2.  **Code-Generierung:** Wir generieren einen **6-stelligen Zufallscode** (z.B. `572409`) und speichern ihn mit einem Zeitstempel (10 Min. gültig) in einer extra Tabelle `verification_codes`.
3.  **Versand:** Über **Nodemailer** schicken wir diesen Code an ein Test-Postfach (Ethereal).
4.  **Frontend-Redirect:** React leitet den User automatisch zur `/verify`-Seite weiter und "merkt" sich die E-Mail (via `location.state`).
5.  **Challenge:** Der User gibt den Code ein. Das Backend prüft:
    - Existiert der Code für diese E-Mail?
    - Ist der Code noch zeitlich gültig?
6.  **Aktivierung:** Erst bei Erfolg wird der User in der DB freigeschaltet.

---

## 3. Technische Umsetzung (Snippets)

### Das Datenbank-Modell

Wir nutzen eine **1:1 oder 1:n Beziehung**. Ein User hat einen (oder mehrere) Codes.

```ts
VerificationCode.init(
  {
    code: DataTypes.STRING,
    userId: DataTypes.INTEGER,
    expiresAt: DataTypes.DATE, // Wichtig für die Sicherheit!
  },
  { sequelize },
);
```

### Der Code-Generator

Ein einfacher, aber effektiver Weg für 6 Ziffern:

```ts
const code = Math.floor(100000 + Math.random() * 900000);
```

### Die Verifizierung im Backend (Logik)

Hier nutzen wir **Eager Loading**, um den Code zusammen mit dem User zu finden:

```ts
const user = await User.findOne({
  where: { email },
  include: [VerificationCode], // Wir laden die verknüpfte Tabelle direkt mit!
});
```

---

## 4. Das Security Mindset

Sicherheit ist kein Feature, das man am Ende "draufklatscht". Es muss von der ersten Zeile Code an mitgedacht werden.

> **Frage dich bei jedem Endpunkt:** > "Was passiert, wenn ich hier eine negative ID sende? Was, wenn ich 10.000 Anfragen pro Sekunde schicke? Was, wenn ich das Feld leer lasse?"

### Unsere goldenen Regeln für heute:

1.  **Passwörter niemals im Klartext:** Immer hashen (z.B. mit `bcrypt`).
2.  **Prinzip der minimalen Rechte:** Gib einem User nur Zugriff auf das, was er wirklich braucht.
3.  **Fehlermeldungen vage halten:** Sag nicht "Passwort falsch", sondern "E-Mail oder Passwort ungültig". Gib einem Angreifer keine Hinweise, ob ein User existiert.

---

## Links

- [Testing with Ethereal](https://nodemailer.com/usage/testing-with-ethereal)
