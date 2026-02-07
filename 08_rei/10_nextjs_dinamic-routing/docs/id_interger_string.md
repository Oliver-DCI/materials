### 1. Das Problem: Datentypen

Alles, was aus einer **URL** kommt, wird vom Browser und von Next.js grundsätzlich als **String** (Text) interpretiert. Selbst wenn in der Adresszeile `/posts/42` steht, ist die `42` für den Server erst einmal nur ein Textstück.

Viele APIs (wie die JSONPlaceholder API, die ihr nutzt) speichern IDs jedoch als **Number** (Zahlen).

---

### 2. Der Vergleichs-Check ⚖️

In JavaScript gibt es zwei Arten, Dinge zu vergleichen:

* **`==` (Abstrakt):** Vergleicht nur den Wert. `42 == "42"` ist `true`. (Gilt als unsicherer Stil).
* **`===` (Strikt):** Vergleicht **Wert UND Datentyp**. `42 === "42"` ist `false`.

Da wir in modernem TypeScript/JavaScript fast immer den strikten Vergleich (`===`) nutzen, würde unsere Suche ohne Umwandlung fehlschlagen:

```tsx
const idFromUrl = "42"; // Typ: string
const postFromApi = { id: 42, title: "Hello" }; // Typ: number

// ❌ Das hier wird "undefined" liefern, weil die Typen nicht passen
const result = posts.find(p => p.id === idFromUrl); 

```

---

### 3. Die Lösung: `parseInt()` oder `Number()`

Um den Vergleich erfolgreich zu machen, müssen wir den "Text" in eine echte Zahl umwandeln:

```tsx
// ✅ Sicherer Vergleich
const result = posts.find(p => p.id === parseInt(idFromUrl));

```
---

<div align="center">
  <a href="../README.md">⬅️ Go home 🏠</a>
</div>

---
