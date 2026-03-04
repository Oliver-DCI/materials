### Verbindung von Nextjs zur Datenbank

1. Erstelle eine Datei `.env.local` und darin füge folgende String:

```bash
postgres://BENUTZER:PASSWORT@HOST:PORT/DATENBANK
DATABASE_URL="postgresql://dein_user:dein_passwort@localhost:5432/todoapp"
```

- Das Port `localhost:5432/` ist eien Abkürzung für den Server `postgres`
- `todoapp` ist deine Datenbank , in der die Tabellen erstellt werden sollen. Du kannst selber den Namen festlegen, z.B. `banane`.

2. AM terminal verbinde dich mit dem Server `psql postgres` und darin erstelle eien Datenbank, die den gleichen Namen haben muss, der in der `.env.local` steht. Denn Nextjs darf selber keine Datenabnk erstellen, und es auch gut so, wegen der Sicherheit.
