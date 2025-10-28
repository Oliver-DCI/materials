#  Backend-Grundlagen Quiz — Express, HTTP & CRUD

> Wiederholung zu: Server, HTTP-Protokolle, CRUD, Request-Body, Request-Params und Validierungs-Workflow.

---

### ⚙️ **Frage 1 – Server-Grundlagen**
Ein Server läuft und hört auf Port 3000.  
Wie reagiert er, wenn kein Endpoint für die angefragte Route existiert?

- A) Er gibt automatisch eine leere Seite zurück  
- B) Er schließt die Verbindung kommentarlos  
- C) Er sendet einen HTTP-Statuscode **404 Not Found**  
- D) Er startet neu  

💡 **Tipp:** Denke an typische Fehlermeldungen bei falschen URLs.

---

### 🌐 **Frage 2 – HTTP-Methoden**
Welche HTTP-Methode wird **standardmäßig** verwendet, wenn man nur Daten vom Server abrufen möchte?

- A) POST  
- B) GET  
- C) PUT  
- D) DELETE  

💡 **Hinweis:** Diese Methode verändert keine Daten, sondern liest sie nur.

---

### 🧱 **Frage 3 – CRUD-Konzept**
Ordne die folgenden CRUD-Operationen den HTTP-Methoden korrekt zu:

| Aktion | HTTP-Methode |
|--------|---------------|
| Create | ❓ |
| Read | ❓ |
| Update | ❓ |
| Delete | ❓ |

Antwortmöglichkeiten:
- A) Create=POST, Read=GET, Update=PUT, Delete=DELETE  
- B) Create=GET, Read=POST, Update=PATCH, Delete=DELETE  
- C) Create=PUT, Read=POST, Update=GET, Delete=PATCH  

💡 **Tipp:** CRUD beschreibt das Standardmuster für API-Operationen.

---

### 📦 **Frage 4 – Request-Body**
Welche Eigenschaft des `req`-Objekts enthält die vom Client **gesendeten JSON-Daten**?

- A) `req.query`  
- B) `req.params`  
- C) `req.body`  
- D) `req.data`  

💡 **Hinweis:** Diese Daten müssen zuerst mit `express.json()` aktiviert werden.

---

### 🔍 **Frage 5 – URL-Parameter**
Wenn du eine Route wie `/api/products/:id` hast, wie greifst du auf den Wert der ID zu?

- A) `req.body.id`  
- B) `req.params.id`  
- C) `req.query.id`  
- D) `req.data.id`  

💡 **Tipp:** Diese Werte werden direkt aus der URL gelesen, nicht aus dem Body.

---

### 🧾 **Frage 6 – HTTP-Statuscodes**
Welche Statuscodes passen zu diesen Szenarien?

| Situation | Statuscode |
|------------|-------------|
| Erfolgreiche Abfrage | ❓ |
| Falsche Anfrage (z. B. ungültiger Body) | ❓ |
| Ressource nicht gefunden | ❓ |
| Serverfehler | ❓ |

Antwortmöglichkeiten:
- A) 200, 400, 404, 500  
- B) 201, 403, 302, 503  
- C) 100, 200, 300, 400  

💡 **Tipp:** 2xx = Erfolg, 4xx = Fehler beim Client, 5xx = Fehler am Server.

---


### 🧮 **Frage 7 – Unterschied zwischen `req.body` und `req.params`**
Welche Aussage ist **richtig**?

- A) `req.body` enthält Daten aus der URL, `req.params` enthält den JSON-Body.  
- B) `req.body` ist für GET-Requests, `req.params` für POST-Requests.  
- C) `req.body` enthält Daten aus dem Request-Body (z. B. POST), `req.params` aus der URL-Struktur.  
- D) Beide sind identisch.  

💡 **Hinweis:** Beide gehören zum selben Request, aber zu unterschiedlichen Teilen.

---

### ⚡ **Frage 8 – Server & Port**
Warum braucht jeder lokale Server (z. B. Express) eine Portnummer?

- A) Damit der Server weiß, auf welcher Netzwerkadresse er Anfragen empfängt.  
- B) Weil Express das verlangt, auch wenn es technisch egal ist.  
- C) Um zwischen verschiedenen HTTP-Methoden zu unterscheiden.  
- D) Damit Cookies gespeichert werden können.  

💡 **Tipp:** Ports sind wie „Türnummern“ im Netzwerkhaus deines Rechners.

---
