## Warum JSON lernen? 🧐

**JSON** ist das **Standardformat** für den Datenaustausch im Web und in vielen Anwendungen. Es ist textbasiert, leichtgewichtig und für Menschen gut lesbar.

| Konzept                   | Erklärung                                                                                                                                                                                                    |
| :------------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Universelle Sprache**   | JSON ist eine **Datenformatsprache**, die von fast allen Programmiersprachen (einschließlich JS und TS) einfach verarbeitet werden kann.                                                                     |
| **Datenaustausch**        | Es wird hauptsächlich verwendet, um Daten zwischen einem **Server (Backend)** und einem **Client (Frontend)**, z.B. einer Web-App in JavaScript/TypeScript, zu senden und zu empfangen (z.B. über **APIs**). |
| **Einfache Verarbeitung** | JSON basiert auf der Syntax von JavaScript-Objektliteralen, was es extrem einfach macht, JSON-Strings in JavaScript-Objekte umzuwandeln (`JSON.parse()`) und umgekehrt (`JSON.stringify()`).                 |

---

## Warum JSON mit TypeScript (TS) und JavaScript (JS) lernen?

Das Zusammenspiel von JSON, JS und TS ist fundamental für die moderne Webentwicklung:

### JavaScript (JS)

JSON steht für **JavaScript Object Notation**, was die enge Verbindung bereits im Namen trägt.

- **Lesen und Schreiben:** Mit den nativen JS-Funktionen (`JSON.parse()` und `JSON.stringify()`) können Sie JSON-Daten blitzschnell in speicherbare Zeichenketten umwandeln und wieder zurück in nutzbare JavaScript-Objekte.
- **Web-Interaktion:** Jede moderne Anwendung, die Daten von einem Server abruft oder an ihn sendet (über `fetch` oder `XMLHttpRequest`), arbeitet fast immer mit JSON.

### TypeScript (TS)

TypeScript baut auf JavaScript auf und bringt den Vorteil der **Typisierung**.

- **Typsicherheit:** JSON-Daten, die Sie von einer API erhalten, sind zunächst unspezifisch (`unknown` oder `any`). Durch das Erstellen von **TypeScript-Interfaces** oder **Types** können Sie die erwartete Struktur der JSON-Daten definieren.
- **Fehlervermeidung:** Die Typisierung (z.B. der erwarteten Felder) hilft dem Compiler, Fehler bereits während der Entwicklung zu erkennen, wenn die JSON-Struktur nicht Ihren Erwartungen entspricht. Dies macht Ihren Code robuster und weniger fehleranfällig zur Laufzeit.

---

### Syntax `{"key": "value,}`-pairs

```json
{
  "firstName": "socrates"
}
```

## Verwendung von JSON mit PostgreSQL 💾

**Ja, Sie können JSON-Daten sehr gut in PostgreSQL verwenden\!**

PostgreSQL bietet **native Unterstützung** für JSON-Daten, wodurch es die Flexibilität einer NoSQL-Datenbank mit der Stabilität einer relationalen Datenbank kombiniert.

### JSON-Datentypen in PostgreSQL

Postgres stellt zwei spezielle Datentypen zur Verfügung:

1.  **`JSON`:** Speichert eine **exakte Kopie** des eingegebenen JSON-Texts, einschließlich Whitespace und doppelter Schlüssel. Beim Abfragen muss dieser Text jedes Mal neu geparst werden.
2.  **`JSONB` (bevorzugt)💡:** Speichert die Daten in einem **binären Format** (Binary JSON).
    - **Vorteil:** Die Eingabe ist minimal langsamer, da die Konvertierung stattfindet, aber das **Abfragen und Verarbeiten ist deutlich schneller**, da kein erneutes Parsen nötig ist.
    - **Nachteil:** Es werden keine Whitespaces oder die Reihenfolge der Schlüssel beibehalten, und doppelte Schlüssel werden entfernt.

### Speichern und Abfragen

Sie können eine Spalte in Ihrer Tabelle einfach als `JSONB` deklarieren:

```sql
CREATE TABLE produkte (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    eigenschaften JSONB -- Speichert flexible JSON-Objekte
);
```

Postgres bietet leistungsstarke **JSON-Operatoren** und **Funktionen** an, um die gespeicherten Daten direkt in SQL abzufragen, ohne sie vollständig laden zu müssen:

| Operator  | Beschreibung                                                      | Beispiel                                                               |
| :-------- | :---------------------------------------------------------------- | :--------------------------------------------------------------------- |
| **`->`**  | Holt ein JSON-Objekt-Feld (gibt JSON zurück)                      | `SELECT eigenschaften -> 'farbe' FROM produkte;`                       |
| **`->>`** | Holt ein JSON-Objekt-Feld als **Text** (gibt Text zurück)         | `SELECT eigenschaften ->> 'gewicht' FROM produkte;`                    |
| **`@>`**  | Prüft, ob ein JSONB-Wert einen anderen Wert enthält (Containment) | `SELECT * FROM produkte WHERE eigenschaften @> '{"lager": "Berlin"}';` |

Das Erlernen von JSON, TS und JS ist daher der Schlüssel, um eine **End-to-End-Anwendung** zu entwickeln, bei der Sie:

1.  **JSON** als universelles Datenformat nutzen.
2.  Mit **TypeScript** und **JavaScript** die Daten sicher und effizient auf dem Server/Client verarbeiten.
3.  Die flexiblen JSON-Strukturen in **PostgreSQL** speichern und mit SQL-Funktionen abfragen.

## Referenz
- [Einführung in JSON](https://www.json.org/json-de.html)
- [JavaScript & TypeScript direkt in PostgreSQL ausführen](https://www.youtube.com/watch?v=4DzXCpRNt14)
- [JSON Tutorial für Anfänger (sollte jeder Programmierer wissen)](https://www.youtube.com/watch?v=KccgQkIdMnU&t=27s)

### Für SQL

- [What Is JSON | Explained](https://www.youtube.com/watch?v=cj3h3Fb10QY)
