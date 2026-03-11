# Coffeshop

## Stack

- bun
- TypeSccript
- Nextjs
- sequelize
- pg pg-hstore
- bcrypt , für die Verschlüsselung unseres Paswortes
- Next-Auth, für die Authetifizierung

## Ordnerstuktur

Diese Strukturt ist dür die Verwaltung unseres Shops, ohne Authorizierung ohne Athentifizierung

- .env,
- src/app
  - users
  - orders
  - products
  - invoice/[id]/route.ts
- src/models
  - index.ts
  - Order.ts
  - Product.ts
  - User.ts
- src/componenst
  - Button
- src/serviceDb
  - getAllUsers()
  - getAllproducts
  - getOrders
- src/config
  - sequelize
- src/db
  - index.ts, hier haben wir unsere DB starten
  - seedData.ts, Das sind unsere Testdaten

### 0. Datenbank anlegen
```sql
psql postgres
CREATE DATABASE restaurant;
```
### Setup
1. Schritt
```bash
bun create next-app@latest coffeeshop

```
2. Schritt
```bash
bun add sequelize pg pg-hstore lucide-react

```
3. Schritt
```bash
bun add -d @types/pg
```
4. Schritt in `package.json`
```json
 "seed": "bun run src/scripts/seedDabase"
```