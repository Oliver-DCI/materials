## Die ersten 3 Normalisierungsregeln (NF)

### 1. Normalform (1NF): "Atomarität & Eindeutigkeit"

**Regel:** Jedes Attribut (Feld) muss **atomar** sein (nur ein Wert pro Zelle) und die Tabelle muss **frei von Wiederholungsgruppen** sein. Zudem ist ein eindeutiger Primärschlüssel zwingend erforderlich.

- **Problem:** In der Spalte `Hobbys` stehen mehrere Werte: "Fußball, Lesen, Kochen".
- **Lösung:** Die Werte werden aufgeteilt. Entweder erhält jeder Wert eine eigene Zeile (wobei der Primärschlüssel dann aus der Kombination von Person und Hobby besteht) oder – sauberer – die Hobbys werden in eine eigene Tabelle ausgelagert.

### 2. Normalform (2NF): "Vollständige funktionale Abhängigkeit"

**Voraussetzung:** Die Tabelle befindet sich bereits in der **1NF**.
**Regel:** Jedes Nicht-Schlüssel-Attribut muss vom **vollständigen** Primärschlüssel abhängen. Das ist nur relevant, wenn der Primärschlüssel aus mehreren Spalten besteht (zusammengesetzter Schlüssel).

- **Problem:** Ein zusammengesetzter Schlüssel aus `RechnungsNr` und `ArtikelID`. Wenn in dieser Tabelle der `Kundenname` steht, ist das ein Fehler: Der Name gehört zur Rechnung, egal welcher Artikel darauf steht. Er hängt also nur von einem _Teil_ des Schlüssels ab.
- **Lösung:** Aufsplittung in zwei Tabellen:

1. **Rechnung:** `RechnungsNr` (PK), `Kundenname`.
2. **Rechnungspositionen:** `RechnungsNr` (FK), `ArtikelID` (FK), `Menge`.

### 3. Normalform (3NF): "Keine transitiven Abhängigkeiten"

**Voraussetzung:** Die Tabelle befindet sich bereits in der **2NF**.
**Regel:** Es dürfen keine Abhängigkeiten zwischen Nicht-Schlüssel-Attributen bestehen. Ein Feld darf nicht über einen "Umweg" (transitiv) vom Primärschlüssel abhängen.

- **Problem:** In der Tabelle `Mitarbeiter` gibt es `MitarbeiterID` (PK), `Name`, `PLZ` und `Stadt`.
- Die `Stadt` hängt direkt von der `PLZ` ab.
- Die `PLZ` hängt von der `MitarbeiterID` ab.
- **Resultat:** Die `Stadt` hängt "über Bande" von der `MitarbeiterID` ab.

- **Lösung:** Die `Stadt` wird in eine separate Tabelle `Orte` (`PLZ`, `Stadt`) ausgelagert. In der Mitarbeiter-Tabelle bleibt nur die `PLZ` als Fremdschlüssel.

---

### Der Merksatz (The "Codd" Oath)

Der von dir zitierte Spruch ist der Goldstandard unter Datenbank-Entwicklern. Er stammt ursprünglich von William Kent und ehrt Edgar F. Codd:

> "Every non-key attribute must provide information about **the key** (1NF), **the whole key** (2NF), and **nothing but the key** (3NF), so help me Codd."

- **The Key:** Jedes Feld braucht einen Bezug zum Schlüssel (1NF).
- **The Whole Key:** Es darf nicht nur von einem Teil des Schlüssels abhängen (2NF).
- **Nothing But the Key:** Es darf keine Abhängigkeiten untereinander geben, die nichts mit dem Schlüssel zu tun haben (3NF).

---
