# Datenbankkonzepte

![alt text](./assesst/database_bibliothek.png)

**Ziele**

- **Was ist eine Datenbank?**
- **Was ist ein Datenbanksystem?**
- **Unterschied zwischen relationale Datenbank() und nicht relationale Datenbank (NoSQL)**
- **Datebank anlegen mit postgres**

## 1. Datenbank

Eine **Datenbank** ist eine systematische, strukturierte und integrierte Sammlung von Daten, die digital gespeichert und verwaltet werden. Früher wurden Informationen häufig in Papierakten oder Karteikarten organisiert, heute übernehmen Datenbanken diese Aufgabe effizienter und sicherer.

**Beispiel:**
Eine Universitätsdatenbank speichert Informationen über Studierende, Kurse und Noten in strukturierten Tabellen.

---

### 1.1 Datenbanksystem (DBMS)

Ein **Datenbankmanagementsystem (DBMS)** ist eine Software zur Verwaltung von Datenbanken. Es ermöglicht das Erstellen, Speichern, Bearbeiten, Suchen und Absichern von Daten.

Typische Aufgaben eines DBMS sind:

### 1.2 Datendefinition (DDL — Data Definition Language)

Definition der Struktur der Datenbank, z. B. Tabellen, Attribute und Beziehungen.

**Beispiel:**

- Tabelle `Studierende` erstellen
- Spalten wie `Matrikelnummer`, `Name`, `Studiengang` definieren

---

### 1.3 Datenmanipulation (DML — Data Manipulation Language)

Verwaltung der gespeicherten Daten.

Dazu gehören die **CRUD-Operationen**:

- Create (Einfügen)
- Read (Lesen)
- Update (Ändern)
- Delete (Löschen)

**Beispiel:**

- Einen neuen Studierenden speichern
- Eine Note aktualisieren
- Einen Datensatz löschen

---

### 1.4 Datenkontrolle (DCL — Data Control Language)

Steuerung von Zugriffsrechten auf die Datenbank.

**Beispiele:**

- Benutzerkonten anlegen
- Passwörter verwalten
- Lese- oder Schreibrechte vergeben

---

## 2. Datenbanktypen im Vergleich

Es gibt zwei Haupttypen von Datenbanken

- **SQL** (Structured Query Language) - Relationale
- **NoSQL** (Not Only SQL) - Nicht-Relationale

#### 2.1 Relationale vs. Nicht-Relationale Datenbanken

![Text](./assesst/database_sql_no_sql.png)

| **Merkmal**        | **Relationale Datenbanken**                               | **Nicht-Relationale Datenbanken (NoSQL)**                            |
| ------------------ | --------------------------------------------------------- | -------------------------------------------------------------------- |
| **Datenstruktur**  | Tabellen mit Zeilen und Spalten                           | Dokumente, Schlüssel-Wert-Paare, Graphen usw.                        |
| **Schema**         | Festgelegt (feste Struktur)                               | Schemafrei (flexibel, keine feste Struktur).                         |
| **Flexibilität**   | Begrenzt, Änderungen sind aufwendig                       | Sehr hoch, ideal für dynamische Daten                                |
| **Beziehungen**    | Unterstützt komplexe **_ Beziehungen_** zwischen Tabellen | Schwach oder keine Unterstützung von Beziehungen.                    |
| **Abfragesprache** | SQL (Structured Query Language)                           | Abhängig von der Datenbank, z. B. JSON-ähnliche Abfragen in MongoDB. |
| **Skalierbarkeit** | Vertikale Skalierung (mehr Ressourcen pro Server)         | Horizontale Skalierung (mehr Server hinzufügen).                     |
| **Performance**    | Besser für strukturierte und standardisierte Daten        | Schneller bei großen Datenmengen oder unstrukturierten Daten         |

![alt text](./assesst/sql_vs_no_sql.png)

---

### 2.2 Übsersicht über verschieden Datenbanksysteme

Es gibt unterschiedliche Arten von Datenbankmanagementsystemen (DBMS), die wichtisten lassen sich in drei Hauptkategorien einteilen:

#### 2.2.1 **_SQL-Datenbank_**: (Relationale Datenbanken)

Die Daten werden in Tabellen mit Zeilen und Spalten gespeichert. Beziehungen zwischen Tabellen werden über Schlüssel definiert.

Sie verwenden die Abfragesprache SQL **(Structured Query Language)**.
Typische Systeme sind:

- MySQL
- PostgreSQL
- Oracle Database

**Beispiel:**

Eine Tabelle Studierende enthält `Matrikelnummer`, `Name` und `Studiengang`.
Eine weitere Tabelle Noten ist über die Matrikelnummer verknüpft.

#### 2.2.2 NoSQL-Datenbank

NoSQL-Datenbanken sind flexibler und werden häufig bei großen oder unterschiedlich strukturierten Datenmengen eingesetzt. Es gibt verschiedene Typen:

**Dokumentorientierte Datenbanken**

- MongoDB (**_Dokumentorientiert_**)

**Beispiel:**
Ein Benutzerprofil wird als ein vollständiges **`JSON`-Dokument** gespeichert.

**Graphdatenbanken**

Speichern Daten als Knoten und Beziehungen (Graphen).

- Neo4j

Geeignet für soziale Netzwerke oder Empfehlungssysteme.

**Spaltenorientierte Datenbanken**(Casandra), **Key-Value-Datenbanken**(Redis)

#### 2.2.3 Hybride Datenbanken

Hybride Datenbanken kombinieren Eigenschaften von SQL- und NoSQL-Systemen.

**Beispiele:**

- PostgreSQL (unterstützt relationale und JSON-Daten)

- ArangoDB (unterstützt Dokumente, Graphen und Key-Value)

#### Zusammenfassung

- **SQL** → strukturierte, relationale Daten
- **NoSQL** → flexible oder sehr große Datenmengen
- **Hybrid** → Kombination beider Ansätze

## 3. Warum SQL lernen?

**SQL (Structured Query Language)** ist die Standardsprache für relationale Datenbanken.
Fast jede moderne Anwendung – Web-Apps, Online-Shops, Banking-Systeme oder Unternehmenssoftware – speichert strukturierte Daten in einer relationalen Datenbank.

Wenn Daten strukturiert gespeichert sind, ist **SQL der zentrale Schlüssel**, um sie zu erstellen, zu lesen, zu ändern und zu analysieren.

---

### 3.1 Was ist besonders an SQL?

SQL ist eine **deklarative Sprache**.
Das bedeutet:
Du sagst der Datenbank, **was** du haben möchtest – nicht **wie** sie es berechnen soll.
Die Datenbank entscheidet selbst über den effizientesten Weg.

**Beispiel:**

```sql
SELECT name FROM student;
```

Du beschreibst nur das Ziel (alle Namen anzeigen).
Die interne Optimierung übernimmt das Datenbanksystem.

---

### 3.2 Warum ist SQL wichtig?

#### 3.2.1 Präzision

Du kannst exakt festlegen, welche Daten du sehen möchtest.

Beispiel:

```sql
SELECT name FROM student WHERE fach = 'Informatik';
```

---

#### 3.3.2 ACID-Sicherheit

SQL-Datenbanken arbeiten mit **Transaktionen**, die ACID-Eigenschaften erfüllen:

- **A**tomicity (Alles oder nichts)
- **C**onsistency (Konsistenz)
- **I**solation (Isolation)
- **D**urability (Dauerhaftigkeit)

Praxisbeispiel:
Bei einer Banküberweisung wird das Geld entweder korrekt abgebucht **und** gutgeschrieben – oder gar nicht. Es gibt keinen halben Zustand.

---

#### 3.3.3 Standardisierung

SQL ist weitgehend standardisiert.
Wenn du SQL lernst, kannst du es in vielen Systemen anwenden, z. B.:

- PostgreSQL
- MySQL
- Microsoft SQL Server

---

### 3.3.4 Hohe Verbreitung

SQL-Datenbanken sind weltweit der am häufigsten eingesetzte Datenbanktyp im Unternehmensumfeld.

---

## 4 Warum PostgreSQL?

Wir verwenden im Kurs **PostgreSQL**.

PostgreSQL ist:

- Open Source und kostenlos
- Sehr leistungsfähig
- Weit verbreitet in Industrie und Forschung
- Stabil und professionell einsetzbar

Es wird oft auch „Postgres“ oder in der Konsole „psql“ genannt.

---

## 5. Grundlegende SQL-Befehle (Erster Praxisteil)

Heute konzentrieren wir uns auf drei Grundbefehle:

- `CREATE`
- `INSERT`
- `SELECT`

Diese gehören zur **Datenmanipulation und -definition**.

---

### 5.1 CREATE – Struktur erstellen

Erstellt eine Tabelle:

```sql
CREATE TABLE student (
    matrikelnummer SERIAL PRIMARY KEY,
    name TEXT,
    fach TEXT
);
```

---

### 5.2 INSERT – Daten einfügen

```sql
INSERT INTO student (name, fach)
VALUES ('Anja Müller', 'Informatik');
```

---

### 5.3 SELECT – Daten abfragen

```sql
SELECT * FROM student;
```

---

## 6. SQL Postgres installieren

[Mehr daüber lesen](./docs/install.md)

## 7. Grundabfragen `create, insert, select `

[Mehr darüber lesen](./docs/create_table_select_insert.md)

## Referenz

- [Relational to Document Model](https://learn.mongodb.com/learn/course/relational-to-document-model/relational-to-document-model/model-for-workloads)
- [Wikipedia- Datenbank](https://de.wikipedia.org/wiki/Datenbank)
  [GraphQL](https://learn.mongodb.com/learn/course/relational-to-document-model/relational-to-document-model/model-for-workloads)

### Links

### Werkzeugen für die Arbeit mit SQL

- [Erstellen von Entity-Relationship-Diagrammen mit Draw.io](https://www.youtube.com/watch?v=lAtCySGDD48)
- [Next Js 15 | Tutorial para Principiantes 2025 1era parte | Completo en Español](https://www.youtube.com/watch?v=c_DPfd85qTM)
- [SQL für Data Science: Die 8 Minuten, die Ihre Karriere verändern werden](https://www.youtube.com/watch?v=ubyZXK3a28I)

- [“Comparing MongoDB and SQL Databases: Understanding Their Role in Data Analysis and Data Mining”](https://medium.com/@shubavarma/comparing-mongodb-and-sql-databases-understanding-their-role-in-data-analysis-and-data-mining-d916704dde5c)

**Online Server zum Testen**

- [Online SQL Editor](https://www.programiz.com/sql/online-compiler)
- [Online SQL - Testen](https://pg-sql.com/)

### Aufgabe

- [260223-database-sql](https://classroom.github.com/a/cF82Plsy)
