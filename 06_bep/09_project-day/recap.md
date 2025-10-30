# \*Recap-Quiz: Express + Bun + TypeScript\*\*

✅

## ⚙️ **1. Server & Grundlagen**

### **1️⃣ Was macht `app.listen(PORT)` in Express?**

A) Es beendet den Server.
B) Es startet den Server und lässt ihn auf Anfragen „zuhören“. ✅
C) Es speichert alle Routen im Speicher.
D) Es prüft, ob die Route `/` vorhanden ist.

---

### **2️⃣ Was ist der Unterschied zwischen `res.send()` und `res.json()`?**

A) `res.send()` sendet HTML , `res.json()` sendet Objekte als JSON.
B) Beide sind identisch.
C) `res.json()` konvertiert JS-Objekte automatisch in JSON-Text. ✅
D) `res.send()` kann keine Strings senden.

> 💡 **Hinweis:** In APIs nutzen wir meist `res.json()`.

---

## 🧾 **2. CRUD & HTTP-Methoden**

### **3️⃣ Welche Zuordnung ist korrekt?**

| Aktion    | HTTP-Methode |
| --------- | ------------ |
| 🟩 Create | ?            |
| 🟦 Read   | ?            |
| 🟨 Update | ?            |
| 🟥 Delete | ?            |

A) POST, GET, PUT/PATCH, DELETE ✅
B) GET, POST, PATCH, DELETE
C) POST, PUT, GET, DELETE
D) GET, GET, POST, PATCH

---

### **4️⃣ Warum ist `GET /api/users/:id` anders als `GET /api/users`?**

A) Beide geben alle Benutzer zurück.
B) Der erste holt **einen Benutzer**, der zweite **alle Benutzer**. ✅
C) Der zweite ist nur für Admins sichtbar.
D) Beide führen dieselbe Funktion aus.

> 💡 **Hinweis:** `:id` bedeutet Pfadparameter (z. B. `/api/users/2`).

---

## 🧱 **3. Middleware (global & routing-spezifisch)**

### **5️⃣ Was ist eine Middleware in Express?**

A) Eine Datenbank.
B) Eine Funktion zwischen Request und Response. ✅
C) Eine API-Endpunktbeschreibung.
D) Ein Modul zum Speichern von Dateien.

> 💡 **Tipp:** Middleware = Zwischen-Schicht = Kontrolle oder Prüfung.

---

### **6️⃣ Unterschied zwischen globaler und Routen-Middleware:**

A) Global gilt für alle Anfragen, Routen-Middleware nur für bestimmte Routen.
B) Global-Middleware darf kein `next()` haben. ✅
C) Routen-Middleware darf nur GET-Anfragen prüfen.
D) Global-Middleware läuft nach der Antwort.

> 💡 **Hinweis:** Reihenfolge im Code entscheidet.
**Bsp:**
- `app.use(express.json(),)` // Globale middleware
- `app.use(morgan("dev"))`.  // Globale middleware
- `app.use("/api/todos, todoRouter)` // route Middleware

- `app.get("/", (req, checkAge,res, next)=>{...})` //

---

### **7️⃣ Was macht `app.use()` in Express?**

A) Startet den Server.
B) Fügt Middleware oder Routen global hinzu. ✅
C) Speichert Daten in einer Datei.
D) Beendet alle Requests.

> 💡 **Beispiel:** `app.use(express.json())` → aktiviert JSON-Parsing für alle Anfragen.

---

## 🧭 **4. Routing & Router()**

### **8️⃣ Wofür nutzen wir `express.Router()`?**

A) Um mehrere Server gleichzeitig zu starten.
B) Um Routen zu strukturieren und zu gruppieren. ✅
C) Um Middleware zu deaktivieren.
D) Um Umgebungsvariablen zu setzen.

> 💡 **Hinweis:** Router = Mini-App für einzelne Module (z. B. users, products).

---

## 🧰 **5. Logging & Fehlerbehandlung**

### **9️⃣ Was macht `morgan("dev")`?**

A) Misst die CPU-Last des Servers.
B) Zeigt jede Anfrage (Methode, URL, Zeit, Status) in der Konsole.✅
C) Speichert alle Daten in JSON-Dateien.
D) Erstellt automatisch CRUD-Endpunkte.

> 💡 **Hinweis:** Morgan = Middleware für Logging im Entwicklungsmodus.

---

### **🔟 Wie erkennt Express eine Fehler-Middleware?**

A) Sie hat genau **vier Parameter** (`err, req, res, next`). ✅
B) Sie muss am Anfang stehen.
C) Sie darf kein `next()` aufrufen.
D) Sie heißt immer `errorHandler`. 

> 💡 **Hinweis:** Fehler-Middleware kommt **am Ende** aller anderen.

---

### **11️⃣ Warum ist `next()` in Middleware wichtig?**

A) Es stoppt den Server.
B) Es leitet den Request an die nächste Middleware oder Route weiter. ✅
C) Es startet den Datenbankzugriff.
D) Es beendet alle aktiven Verbindungen.

---

### **12️⃣ Was passiert, wenn man `next()` vergisst?**

A) Express führt die nächste Route trotzdem aus.
B) Die Anfrage bleibt hängen, und der Client erhält keine Antwort. ✅
C) Der Server startet neu.
D) Nichts, alles läuft normal.

---

### **13️⃣ Warum ist Fehlerbehandlung wichtig in APIs?**

A) Damit der Server bei Fehlern ruhig bleibt.
B) Damit Clients verstehen, was schiefgelaufen ist.
C) Damit Logs sauber bleiben.
D) Alle oben genannten ✅
