# Shop

## Tech
```tsx
bun add bcrypt
bun add -d @types/bcrypt
```
bun add react-icons
bun add lucide-react
bun add @heroicons/react

### Stylin:
- 

### Die Ordnerstruktur (Next.js 15)

```bash
src/
├── app/
│   ├── layout.tsx                # Root-Layout (HTML, Body, Global CSS, CartProvider)
│   ├── page.tsx                  # 
│   │
│   ├── (auth)/                   # GROUP: Authentifizierung
│   │   ├── layout.tsx            # Zentriertes Layout (grauer Hintergrund, Logo oben)
│   │   ├── login/
│   │   │   └── page.tsx          # <LoginForm />
│   │   └── register/
│   │       └── page.tsx          # <RegisterForm />
│   │
│   ├── (shop)/                   # GROUP: Kundenseite
│   │   ├── layout.tsx            # Mit <Header /> und <Footer />
│   │   ├── page.tsx              # Startseite mit <Hero />
│   │   ├── produkte/
│   │   │   ├── page.tsx          # Artikelliste (Bohnen, Maschinen)
│   │   │   └── [id]/             # Einzelansicht (Dynamic Route)
│   │   ├── checkout/             # Warenkorb-Übersicht (Geschützt)
│   │   ├── about/
│   │   │   └── page.tsx          # Über uns Seite
│   │   └── kontakt/
│   │       └── page.tsx          # Kontaktformular
│   │
│   ├── (dashboard)/              # GROUP: Verwaltung
│   │   ├── layout.tsx            # Admin-Layout (Sidebar statt Top-Nav)
│   │   └── admin/
│   │       ├── page.tsx          # Statistiken (Umsatz, User)
│   │       └── produkte/         # CRUD-Interface für Kaffeemaschinen
│   │
│   └── api/                      # Backend-Endpunkte (z.B. für Stripe)
│
├── actions/                      # SERVER ACTIONS
│   ├── auth-actions.ts           # loginAction, registerAction, logoutAction
│   └── shop-actions.ts           # placeOrder, updateStock
│
├── components/                   # UI-BAUSTEINE
│   ├── layout/                   # Globaler Rahmen
│   │   ├── Header.tsx            # Deine Navigationsleiste
│   │   ├── Footer.tsx            # Dein neuer Footer (Hamburg)
│   │   └── CartCounter.tsx       # Client-Component für den Zähler
│   ├── auth/                     # Spezifisch für Login/Reg
│   │   ├── LoginForm.tsx
│   │   └── RegisterForm.tsx
│   ├── shop/                     # Spezifisch für Produkte
│   │   ├── Hero.tsx              # Der schicke Hero mit Zoom
│   │   └── ProductCard.tsx
│   └── ui/                       # Wiederverwendbare Basis (Buttons, Inputs)
│
├── context/                      # STATE MANAGEMENT
│   └── CartContext.tsx           # Warenkorb-Logik (use client)
│
├── lib/                          # HILFSFUNKTIONEN
│   ├── types.ts                  # User, Product, ActionResponse (Zentral!)
│   ├── auth-utils.ts             # bcrypt, jose (JWT), getSession
│   ├── db/
│   │   ├── user-service.ts       # DB-Anfragen für Nutzer
│   │   └── product-service.ts    # DB-Anfragen für Caffee-Zubehör
│   └── db-connect.ts             # Mongoose/MongoDB Verbindung (ab morgen)
│
│   ├── middleware.ts             # JWT-Check & Rollenschutz (Admin vs. User)
└── public/                       # Statische Dateien (Logo.svg, Bilder)
```

---

### Vorbereitung für die Fake-Daten in `lib/db/`

Damit dein TypeScript keine Fehler wirft, hier die Vorbereitung:

**1. `lib/db/product-service.ts**`

```typescript
export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imgUrl: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Caffee Maker",
    price: 199.99,
    description: "Bester Kaffee für Coder",
    imgUrl:
      "https://images.pexels.com/photos/6205737/pexels-photo-6205737.jpeg",
  },
];
```

**2. `lib/db/user-service.ts**`

```typescript
export const users = [
  { name: "anton", email: "anton@anton.de", password: "123", roles: "user" },
  { name: "admin", email: "admin@anton.de", password: "123", roles: "admin" },
];
```

---

## 1. zentrale layout `app/layout.tsx` und `app/page.tsc`
