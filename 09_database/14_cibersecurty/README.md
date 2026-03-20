# Cybersecurity Grundlagen

![SQL Injection Overview](https://www.avast.com/hs-fs/hubfs/New_Avast_Academy/SQL%20injection/What%20is%20a%20SQL%20injection.png?width=660&name=What%20is%20a%20SQL%20injection.png)

_Hacker nutzen SQL-Injection-Angriffe, um in eine Website-Datenbank einzudringen._

## Lernziele

- Verständnis der **OWASP Top 10** (Injection als kritischster Punkt).
- Funktionsweise von **SQL Injections** (SQLi) verstehen und reproduzieren.
- Implementierung von Abwehrmechanismen (**Prepared Statements & Validation**).

---

## 0. Eure aktuellen Kenntnisse

Bevor wir tiefer eintauchen, rufen wir uns in Erinnerung, was ihr bereits wisst:

- **Frontend / Client:**
  - Routen-Schutz (Guards/Redirects) - (z.B. `navigate("/todo")`).

  ```ts
  {
       path: "/todo",
       element: (
         <ProtectedRoute allowedRoles={["admin", "user"]}>
           <Todo />
         </ProtectedRoute>
       ),
     },
  ```

  - Einfache Formular-Validierung (z.B. `type="email"`, `required`).

- **Backend:**
  - Authentifizierung & Autorisierung (Rollen wie `admin`, `user`, `viewer`).
  - **Validierung:** Prüfen, ob Daten das richtige Format haben (z.B. E-Mail-Struktur).
  - **Sanitierung:** Bereinigen von Eingaben (z.B. `Tobby@web.de` → `tobby@web.de`).

---

## 1. Einführung in Cybersecurity

### 1.1 Was bedeutet Cybersecurity?

Der Schutz digitaler Systeme vor Angriffen. Dabei fokussieren wir uns auf die **CIA-Triade**:

1.  **Confidentiality (Vertraulichkeit):** Nur Berechtigte sehen Daten.
2.  **Integrity (Integrität):** Daten werden nicht unbefugt verändert.
3.  **Availability (Verfügbarkeit):** Das System bleibt erreichbar.

### 1.2 ⚠️ Typische Web-Angriffe

| Angriff                        | Beschreibung                                                        |
| :----------------------------- | :------------------------------------------------------------------ |
| **SQL Injection**              | Manipulation von Datenbankabfragen durch User-Input.                |
| **XSS (Cross Site Scripting)** | Einschleusen von bösartigem JavaScript in den Browser anderer User. |
| **Phishing**                   | Täuschung von Usern zur Preisgabe von Logins.                       |
| **DDoS**                       | Überlastung des Servers durch massenhafte Anfragen.                 |

### 1.3 Das OWASP Top 10 Framework

Die **Open Web Application Security Project (OWASP)** listet regelmäßig die gefährlichsten Lücken auf. **Injection** steht seit Jahrzehnten fast immer auf Platz 1 oder 2.
👉 [Offizielle OWASP Top 10 Seite](https://owasp.org/Top10/)

---

## 2. SQL Injection (SQLi)

SQL-Injection funktioniert durch das Ausnutzen von Sicherheitslücken in Webanwendungen, die Benutzereingaben ungefiltert in SQL-Abfragen einbetten, um so Datenbankinteraktionen zu manipulieren und Daten unbefugt abzurufen oder zu verändern.

**Gründen**

- **Ursache:** "ungefilterte Benutzereingaben" (das Problem im Code).
- **Mechanismus:** "in SQL-Abfragen einbetten" (die technische Umsetzung).
- **Folge:** "Datenbankinteraktionen manipulieren" (das Resultat).

**Art von Injection:**

- SQL-Injection per Benutzereingabe
- SQL-Injection durch Cookie-Veränderung
- SQL-Injection über Servervariablen
- SQL-Injection mit automatisierten Hacking-Tools

---

### 2.1 Das Problem: Fehlende Trennung

SQL Injection entsteht, wenn **User-Eingaben direkt mit SQL-Befehlen verkettet werden**. Die Datenbank kann dann nicht mehr zwischen "Daten" und "Befehlen" unterscheiden.

### 2.2 Beispiel: Der "Always True" Login

Ein klassischer (unsicherer) Query im Backend:

```sql
SELECT * FROM users WHERE username = '$username' AND password = '$password';
```

**Der Angriff:**
Ein Angreifer gibt als Username folgendes ein: `' OR 1=1 --`
Der resultierende SQL-Befehl lautet:

```sql
SELECT * FROM users WHERE username = '' OR 1=1 --' AND password = '...';
```

- **`OR 1=1`**: Ist immer wahr. Die Datenbank gibt den ersten User der Tabelle zurück (meistens den Admin).
- **`--`**: Kommentiert den Rest der Zeile (das Passwort-Check) einfach aus.

### 2.3 Varianten der Injection

1.  **Classic SQLi:** Daten werden direkt in der Web-Antwort sichtbar.

![Bild](./assest/classic_sql_injection.png)

2. **Blind SQLi:** Man sieht keine Fehlermeldung, kann aber über "Wahr/Falsch"-Fragen an den Server Daten Stück für Stück extrahieren.

![Bild](./assest/blind_sql_injection.png)

---

## 3. Wie kann ich SQL-Injection-Angriffe verhindern?

### 3.1 Unsicherer Code (Beispiel Node.js/Sequelize)

Hier nutzen wir Template Literals, was extrem gefährlich ist:

```ts
app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  // GEFÄHRLICH: String-Konkatenation
  const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;

  const [user] = await sequelize.query(query);
  res.json(user);
});
```

### 3.2 Die Lösung: Prepared Statements

Die Datenbank erhält erst das "Skelett" des Befehls und dann die Daten separat. Die Daten werden niemals als Code ausgeführt.

**Variante A: Mit dem Sequelize ORM (Empfohlen)**

```ts
const user = await User.findOne({
  where: { username, password }, // Sequelize nutzt intern automatisch Prepared Statements
});
```

**Variante B: Parameter Binding (Raw Query)**

```ts
await sequelize.query(
  "SELECT * FROM users WHERE username = ? AND password = ?",
  { replacements: [username, password] },
);
```

---

## 4. Input Security & Validation

### 4.1 Strategie: Allowlist vs. Denylist

- **Denylist (Schlecht):** "Ich verbiete `<script>` und `OR`." (Angreifer finden immer Umwege).
- **Allowlist (Gut):** "Ich erlaube nur Buchstaben und Zahlen." (Viel sicherer!)

### 4.2 Validierung mit Sequelize Models

Nutzt die eingebauten Validatoren, um Schrott-Daten gar nicht erst in die DB zu lassen:

```ts
{
  username: {
    type: DataTypes.STRING,
    validate: {
      is: /^[a-zA-Z0-9_]+$/ // Nur Alphanumerisch + Unterstrich (Allowlist)
    }
  },
  email: {
    type: DataTypes.STRING,
    validate: { isEmail: true }
  }
}
```

---

## Zusammenfassung

1.  **Traue niemals dem User-Input.**
2.  **Nutze niemals String-Verkettung** für SQL-Queries.
3.  **Verwende Prepared Statements** (oder ein ORM wie Sequelize korrekt).
4.  **Validierung** gehört ins Backend, **Encoding** (gegen XSS) ins Frontend.

### **Fazit**

Durch die Anwendung der oben beschriebenen Methoden – insbesondere durch die Nutzung der integrierten Parameter-Verarbeitung von **Sequelize** – kannst du das Risiko von SQL-Injections in deinen Node.js-Anwendungen massiv senken.

Denke immer daran: **Anwendungssicherheit ist ein fortlaufender Prozess.** Es ist entscheidend, deinen Code regelmäßig auf Schwachstellen zu überprüfen. Mit diesen Strategien entwickelst du robuste Anwendungen, die nicht nur ihre Funktion erfüllen, sondern auch die Integrität und Sicherheit der Benutzerdaten garantieren.

---

## Weitere Links zum Lesen

- [OWASP Top 10](https://owasp.org/Top10/)

- [SQL Injection Erklärung](https://owasp.org/www-community/attacks/SQL_Injection)
- [XSS Erklärung](https://owasp.org/www-community/attacks/xss/)
- [SQL-Injection: Der HACK, der Ihre Datenbank in Sekunden ruinieren kann!](https://www.youtube.com/watch?v=cG4FPks53AU)
- [Was ist SQL-Injection und wie läuft sie ab?](https://www.avast.com/de-de/c-sql-injection#:~:text=Eingabebereinigung%20zu%20umgehen.-,Folgen%20von%20SQL%2DInjection%2DAngriffen,Person%20oder%20ganze%20Unternehmen%20haben.)

- [Die Anatomie einer SQL-Injection-Attacke ...](https://www.kiteworks.com/de/risiko-compliance-glossar/sql-injection-attack/#:~:text=Erstellen%20b%C3%B6sartiger%20SQL%2DAnweisungen,Datenbank%20der%20Anwendung%20gesendet%20werden.)

**Interaktive Security Übungen**

- [https://www.hackthebox.com/](https://www.hackthebox.com/)
