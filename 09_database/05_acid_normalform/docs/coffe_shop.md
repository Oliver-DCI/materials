# ☕ Coffee-Shop: Datenbank-Architektur & Backend-Anforderungen

Dieses Dokument beschreibt die relationale Datenbankstruktur für unser neues Coffee-Shop-System. Ziel ist eine saubere Trennung der Daten (Normalisierung), um Redundanzen zu vermeiden und die Datenintegrität zu gewährleisten.

## 🏗️ 1. Die Tabellen-Struktur

Wir setzen auf ein relationales Modell mit vier Kern-Tabellen:

| Tabelle           | Beschreibung                 | Wichtige Felder                                           |
| ----------------- | ---------------------------- | --------------------------------------------------------- |
| **`customer`**    | Stammdaten der Kunden.       | `customer_id` (PK), Name, E-Mail (Unique), Treuepunkte    |
| **`products`**    | Das aktuelle Sortiment.      | `product_id` (PK), Name, Preis, Lagerbestand, Typ, Emoji  |
| **`orders`**      | Der "Kopf" einer Bestellung. | `order_id` (PK), `customer_id` (FK), Zeitstempel          |
| **`order_items`** | Die einzelnen Positionen.    | `order_id` (FK), `product_id` (FK), Menge, Preis_Snapshot |

---

## 🔗 2. Logik der Zusammenarbeit (Step-by-Step)

Für den Webentwickler ist wichtig zu verstehen, wie ein Verkaufsprozess im Backend abläuft:

1. **Identifikation:** Ein Kunde betritt den Shop. Das System prüft die `customer_id` (oder legt einen Gast-Account an).
2. **Bestellkopf-Erstellung:** Sobald die Bestellung beginnt, wird ein Eintrag in `orders` erstellt. Dies fixiert das Datum und wer kauft.
3. **Positionierung:** Jedes gewählte Produkt (Latte, Croissant) wird als eigene Zeile in `order_items` gespeichert.
4. **Preis-Sicherung:** **Wichtig:** Der aktuelle Preis aus `products` wird zum Zeitpunkt des Kaufs in `order_items` kopiert (`price_at_purchase`). So bleiben alte Rechnungen auch bei späteren Preisänderungen korrekt.
5. **Bestands-Update:** Nach Abschluss der Bestellung muss der `product_stock` in der Tabelle `products` reduziert werden.

---

## 🧠 3. Unsere Design-Überlegungen (The Logic)

Hier ist die schrittweise Begründung, warum wir uns für diese Architektur entschieden haben:

### Schritt 1: Trennung von Person und Prozess

Wir speichern Kundendaten (`customer`) getrennt von den Käufen (`orders`).

- **Vorteil:** Ein Kunde kann 100 Mal bestellen, aber wir müssen seinen Namen und seine E-Mail nur einmal speichern. Das spart Platz und verhindert Fehler.

### Schritt 2: Master-Detail-Prinzip (Bestellungen)

Eine Bestellung besteht fast immer aus mehreren Artikeln. Würden wir alles in die `orders`-Tabelle schreiben, hätten wir unsaubere Listen in den Zellen.

- **Lösung:** Die Aufteilung in `orders` (Wer? Wann?) und `order_items` (Was? Wie viel?).

### Schritt 3: Sicherheit durch Fremdschlüssel (FK)

Wir verlangen, dass jede `order_id` in `order_items` existieren muss.

- **Vorteil:** Es können keine "Geister-Bestellungen" entstehen. Die Datenbank erzwingt logische Konsistenz.

### Schritt 4: Historische Datensicherheit

Wir verlinken in `order_items` zwar die `product_id`, speichern aber den Namen und den Preis zusätzlich als Text/Zahl ab.

- **Überlegung:** Wenn wir in zwei Jahren ein Produkt löschen oder den Namen ändern, müssen die alten Rechnungen für das Finanzamt trotzdem noch lesbar bleiben.

---

## 🛠️ Technische Anforderungen an den Entwickler

- **Datenbank:** PostgreSQL (bevorzugt).
- **Constraints:** `NOT NULL` für Pflichtfelder, `CHECK` für Bestände (darf nicht < 0 sein).
- **Transaktionen (ACID):** Ein Verkauf muss atomar sein – entweder wird die ganze Bestellung gespeichert und der Lagerbestand abgezogen, oder gar nichts.
