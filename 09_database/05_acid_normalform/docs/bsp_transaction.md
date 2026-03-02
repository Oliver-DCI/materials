### Ablauf 
```sql
-- Dies ist eine Abfrage, die sofort ausgeführt wird.
CREATE TABLE xaccounts (
    id          SERIAL PRIMARY KEY,
    name        TEXT,
    balance     INT
);

-- Dies ist eine Abfrage, die sofort ausgeführt wird.
INSERT INTO xaccounts
    (name, balance)
VALUES
    ('Alice', 100),
    ('Bob', 100)
;
```

```sql
-- Dies ist eine Abfrage, die sofort ausgeführt wird.
SELECT * FROM xaccounts;

-- Starte eine Transaktion
BEGIN;
UPDATE xaccounts SET balance=9999 WHERE id = 1;    -- Teil der Transaktion, das ist korrekt
UPDATE xaccounts SET failure=9999 WHERE id = 1;    -- Teil der Transaktion, hat einen Fehler!
COMMIT; -- Transaktion schlägt fehl und wird "zurückgerollt", sodass keine der Operationen die Datenbank beeinflusst

-- Dies ist eine Abfrage, die sofort ausgeführt wird.
SELECT * FROM xaccounts;

-- Starte eine Transaktion
BEGIN;
UPDATE xaccounts SET balance=50 WHERE id = 1;   -- Teil der Transaktion
UPDATE xaccounts SET balance=150 WHERE id = 2;  -- Teil der Transaktion
COMMIT; -- Funktioniert!

-- Dies ist eine Abfrage, die sofort ausgeführt wird.
SELECT * FROM xaccounts;
```