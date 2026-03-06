
### 🛠️ Korrektur & Vertiefung: `underscored: true`

In JavaScript nutzen wir standardmäßig **camelCase** (`createdAt`). In SQL-Datenbanken (wie PostgreSQL oder MySQL) ist jedoch **snake_case** (`created_at`) der Industriestandard.

#### Was genau macht `underscored: true`?

Wenn du diese Option in deinem Modell (unter `init`) setzt, fungiert Sequelize als Übersetzer:

1. **Im Code (JS/TS):** Du arbeitest weiterhin mit `myTodo.createdAt`.
2. **In der Datenbank (SQL):** Sequelize schreibt und liest in der Spalte `created_at`.

#### Warum macht man das? (Best Practice)

- **SQL-Konventionen:** Fast alle relationalen Datenbanken nutzen Kleinschreibung und Unterstriche. Das macht Abfragen in Tools wie DBeaver oder im Terminal lesbarer.
- **System-Kompatibilität:** Viele externe Tools (z.B. für Datenanalyse oder Reporting), die direkt auf die DB zugreifen, erwarten `snake_case`.

---

### 📝 Das passiert technisch in PostgreSQL

Ohne `underscored: true` würde PostgreSQL Spalten mit Großbuchstaben (`createdAt`) in Anführungszeichen setzen müssen (`"createdAt"`), was SQL-Abfragen mühsam macht.

Mit `underscored: true` generiert Sequelize dieses saubere Schema:

```sql
CREATE TABLE todos (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  done BOOLEAN DEFAULT false,
  -- Sequelize wandelt die Standard-Timestamps automatisch um:
  created_at TIMESTAMP WITH TIME ZONE NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL
);

```

> **Wichtig:** `underscored: true` wirkt sich nicht nur auf die Timestamps aus, sondern auf **alle** Spalten und sogar auf die Fremdschlüssel (Foreign Keys), die Sequelize automatisch generiert (z.B. `user_id` statt `userId`).

---

### 💡 Profi-Info: Manuelle Benennung vs. Automatik

Wenn du volle Kontrolle haben willst, kannst du für jedes Feld einzeln entscheiden, wie es in der DB heißen soll. Das ist nützlich, wenn du eine alte Datenbank anbindest, die seltsame Namen hat:

```ts
title: {
  type: DataTypes.STRING,
  field: 'spalten_name_in_der_db' // <--- Manuelle Zuweisung
}

```

**Aber:** `underscored: true` ist die "faule" und saubere Lösung für das gesamte Projekt.

---

### 🔗 Ergänzende Links für die README

Um das Thema abzurunden, solltest du diese Links hinzufügen:

- [Sequelize Naming Strategies](https://sequelize.org/docs/v6/other-topics/naming-strategies/) – Alles über camelCase vs. snake_case.
- [Model Configuration Reference](https://www.google.com/search?q=https://sequelize.org/docs/v6/core-concepts/model-basics/%23configuration) – Alle Optionen für `Model.init()`.

---


---

<div align="center">
  <a href="../README.md">⬅️ Go home 🏠</a>
</div>

---
