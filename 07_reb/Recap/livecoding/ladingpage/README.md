# Landingpage mit React + TypeScript + Vite erstellen

![alt text](../../assets/image.png)

### 1. Projekt anlegen

1. **Ordner für Projekt anlegen**

```bash
   mkdir my-project
```

2. **Setup vorbereiten**

```bash
      bun create vite@latest
      bun add tailwindcss @tailwindcss/vite
      bun add react-router-dom
```

3. **Organisation (Ordnerstruktur und Dateien)**

```bash
src/
├─ main.tsx           → Einstiegspunkt
├─ App.tsx
├─ utils/             → Router-Konfiguration
│  └─ routes.tsx      → Dort kommen allen Routen hinein
├─ layouts/           → Layout-Komponenten (z. B. Navbar + Outlet)
│  └─ MainLayout.tsx
├─ components/        → UI-Komponenten
│  ├─ NavBar.tsx
│  ├─ Footer.tsx

├─ pages/             → Seiten-Komponenten
│  ├─ About.tsx
│  ├─ Shop.tsx
│  ├─ ShopDetail.tsx
│  ├─ Home.tsx
│  ├─ Contact.tsx
│  ├─ Service.tsx
│  ├─ ServiceDetail.tsx
│  └─ NotFoundPage.tsx
└─ index.css

```

### 2. Ordners anlegen

```bash
# ./src/
mkdir pages components utils data layouts
```

### 2 Pages erstellen

```bash
# ./src/pages/
touch About.tsx  Shop.tsx ShopDetail.tsx Home.tsx  Contact.tsx Service.tsx  ServiceDetail.tsx  NotFoundPage.tsx
```

### 3. Layout-Komponenten erstellen

- `Navbar.tsx`, `Footer.tsx` erstellen

```bash
# ./src/components/
touch Navbar.tsx Footer.tsx
```

### 4. `routes.tsx`-Datei erstellen

```bash
# /src/utils
touch routes.tsx

```

### 3. Responsive und Accessibility

- Mobile Wiew
- Focus-Ringe
- Semantische **Tags** (`<nav>, etc`)

## Links

- [40 best landing page examples of 2024 (for your swipe file)](https://unbounce.com/landing-page-examples/best-landing-page-examples/)
- [The Best Landing Page Design Inspiration, Templates and More.](https://www.landingfolio.com/)
