## 3. Daten abfragen mit `JOIN` 🔗

Tabellen sind getrennt gespeichert. Mit einem **JOIN** verbinden wir sie über gemeinsame Schlüssel (z. B. `owner_id`, `pet_id`). So können wir zusammengehörige Daten in **einer Abfrage** anzeigen.

**Beispiel aus der Tierarztpraxis:**

Wir möchten **Besitzer + Tiername + Behandlungskosten** gemeinsam sehen. Dafür verbinden wir die Tabellen logisch.

---

### 3.1 `INNER JOIN`

### 👉 Bedeutung:

Zeigt **nur Datensätze, die in beiden Tabellen eine passende Verbindung haben**.

### 📌 Einfach erklärt:

Nur die Schnittmenge beider Tabellen wird angezeigt.

**In unserem Beispiel:**

Nur Tiere, die auch wirklich eine Behandlung haben.

```
Besitzer     Tiere     Behandlungen
   ✔           ✔             ✔   → wird angezeigt
   ✔           ✔             ✖   → wird NICHT angezeigt
```

---

### 3.2 `LEFT JOIN` (LEFT OUTER JOIN)

### 👉 Bedeutung:

Zeigt **alle Datensätze aus der linken Tabelle** und die passenden aus der rechten.
Wenn es keine passenden gibt, werden `NULL`-Werte angezeigt.

### 📌 Einfach erklärt:

Alles von links – auch wenn rechts nichts existiert.

**In unserem Beispiel:**

Alle Tiere – auch wenn sie noch **keine Behandlung** hatten.

```
Linke Tabelle (Tiere) wird vollständig gezeigt.
Fehlende Behandlungen → NULL
```

---

### 3.4 `RIGHT JOIN` (RIGHT OUTER JOIN)

### 👉 Bedeutung:

Zeigt **alle Datensätze aus der rechten Tabelle** und passende aus der linken.

### 📌 Einfach erklärt:

Alles von rechts – auch wenn links nichts existiert.

**In unserem Beispiel:**

Alle Behandlungen werden angezeigt – auch wenn ein Tier-Datensatz fehlen würde.

```
Rechte Tabelle (Behandlungen) wird vollständig gezeigt.
Fehlende Tierdaten → NULL
```

---

### 3.4 `FULL JOIN` (FULL OUTER JOIN)

### 👉 Bedeutung:

Zeigt **alle Datensätze aus beiden Tabellen**.
Wenn keine passende Verbindung existiert, werden fehlende Werte als `NULL` angezeigt.

### 📌 Einfach erklärt:

Vereinigung beider Tabellen – alles wird angezeigt.

**In unserem Beispiel:**

- Tiere mit Behandlung
- Tiere ohne Behandlung
- (Theoretisch) Behandlungen ohne Tier

```
Alles aus beiden Tabellen.
Fehlende Partner → NULL
```

---

### Wann benutzt man welchen JOIN?

| Situation                              | Passender JOIN |
| -------------------------------------- | -------------- |
| Nur gültige Kombinationen anzeigen     | INNER JOIN     |
| Alle Tiere sehen, auch ohne Behandlung | LEFT JOIN      |
| Alle Behandlungen anzeigen             | RIGHT JOIN     |
| Vollständige Übersicht                 | FULL JOIN      |

---
