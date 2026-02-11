

### Ordnertruktur


```text
src/
├── app/
│   ├── layout.tsx               # Root-Layout (HTML, Body, Global CSS)
│   ├── middleware.ts            # Auth- & Rollen-Check (Der Türsteher)
│   │
│   ├── (auth)/                  # GROUP: Login & Register
│   │   ├── layout.tsx           # Zentriertes Layout für Auth-Forms
│   │   ├── login/
│   │   └── register/
│   │
│   ├── (shop)/                  # GROUP: Öffentlicher Shop & Kunden
│   │   ├── layout.tsx           # Shop-Header (Logo, Warenkorb, User-Menü)
│   │   ├── page.tsx             # Startseite (Begrüßung)
│   │   ├── produkte/
│   │   │   ├── page.tsx         # Produktliste (Caffee Maker etc.)
│   │   │   └── [id]/            # Produktdetails
│   │   └── checkout/            # Geschützte Route für Bestellungen
│   │
│   ├── (dashboard)/             # GROUP: Admin-Bereich
│   │   ├── layout.tsx           # Admin-Sidebar Layout
│   │   └── admin/
│   │       ├── page.tsx         # Dashboard-Statistiken
│   │       └── produkte/        # Warenbestand verwalten
│   │
│   └── api/                     # Optionale API-Routen (z.B. Stripe Webhooks)
│
├── actions/                     # Server Actions (Zentrale Logik)
│   ├── auth.ts                  # loginAction, registerAction
│   └── shop.ts                  # orderAction, addProductAction
│
├── components/                  # UI-Komponenten
│   ├── ui/                      # Basis-Elemente (Button, Input)
│   ├── shop/                    # ProductCard, Navbar
│   └── admin/                   # AdminTable, Sidebar
│
├── lib/                         # Das "Gehirn" der App
│   ├── types.ts                 # ZENTRALE TYPEN (User, Product, Role)
│   ├── auth-utils.ts            # JWT (jose), encrypt/decrypt, getSession
│   ├── db/                      # Heute Fake-DB, morgen MongoDB
│   │   ├── user-service.ts      # getUserByEmail, createUser
│   │   └── product-service.ts   # getAllProducts, getProductById
│   └── db-connect.ts            # Morgen: MongoDB Verbindungs-Logik
│
└── public/                      # Bilder & Icons

```

---

### Beschreibung

1. **Zentrale Typen (`lib/types.ts`):** Da du hier deine Interfaces (`Product`, `User`) definierst, kannst du sie überall importieren. Das verhindert "Any"-Typen und macht den Umstieg auf Mongoose morgen zum Kinderspiel.
2. **Service-Layer (`lib/db/`):** Deine Komponenten rufen nicht direkt die DB auf. Sie rufen Funktionen wie `getAllProducts()` auf. Morgen musst du nur den Inhalt dieser Funktionen ändern (von Fake-Array zu MongoDB-Query).
3. **Layout-Trennung:** Der Admin sieht ein völlig anderes Interface (Sidebar) als der Kunde (Navbar oben), ohne dass du komplizierte `if/else`-Logik in eine einzige Layout-Datei schreiben musst.

---

### Users: `{"admin" | "user"}` 


```typescript
// src/lib/types.ts
export type Role = "admin" | "user";

export interface User {
  id: string;
  name: string;
  email: string;
  roles: Role;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imgUrl: string;
}

// Typ für die Server Action Antworten
export type ActionResponse = {
  error?: string;
  success?: boolean;
};

```
