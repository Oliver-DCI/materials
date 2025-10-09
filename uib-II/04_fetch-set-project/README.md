# Projekt – Bun + TypeScript Challenge am Beispiel Rezept

Eine moderne **dynamische Rezept-Galerie**, entwickelt mit **Bun**, **TypeScript** und optionalem **CSS-Framework** (Tailwind, Bootstrap oder SASS).  
Dieses Projekt ruft Rezepte von der öffentlichen API [dummyjson.com/recipes](https://dummyjson.com/recipes) ab und rendert sie als responsive Karten auf der Seite.

---

## 🚀 Projektziel

Erstelle eine responsive Rezept-Galerie, die:

- Daten von einer API (`https://dummyjson.com/recipes`) lädt
- Ein modernes Layout mit **Tailwind CSS**, **Bootstrap**, **SASS** oder **Pure CSS** nutzt
- Modular aufgebaut ist (nach Best Practices für Skalierbarkeit)
- Mit **Bun** als Runtime und Builder läuft

---

## 🧱 Projektstruktur

```php

project-root/
│
├── src/
│   ├── api/           # Enthält API-Aufrufe (z. B. fetchRecipes)
│   ├── env/           # Umgebungsvariablen, Konfigurationen
│   ├── types/         # Typdefinitionen (z. B. Recipe, Ingredient etc.)
│   ├── components/    # Template- oder UI-Komponenten
│   └── index.ts       # main, rendert die Anwendung
│
├── index.html         # HTML-Hauptdatei (enthält z. B. <div id="gallery">)
├── package.json       # Projektkonfiguration & Scripts
├── tsconfig.json      # TypeScript-Konfiguration
└── README.md          # Diese Datei

```

---

## ⚙️ Setup & Konfiguration

### 1️⃣ Projekt initialisieren

Im Hauptverzeichnis ausführen:

```bash
bun init -y
```

---

### 2️⃣ TypeScript konfigurieren

Diese Konfiguration ist nur für dieses Projekt angepasst.

Passe deine **`tsconfig.json`** wie folgt an:

```json
{
  "compilerOptions": {
    // Environment setup & latest features
    "lib": ["ESNext", "DOM"],
    "target": "es2022",
    "module": "nodenext",
    "moduleDetection": "force",
    "jsx": "react-jsx",
    "allowJs": true,

    // Bundler mode
    "moduleResolution": "nodenext",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "noEmit": true,

    // Best practices
    "strict": true,
    "skipLibCheck": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,

    // Some stricter flags (disabled by default)
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noPropertyAccessFromIndexSignature": false
  },
  "paths": {
    "@/*": ["./src/*"]
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"]
}
```

---

### 3️⃣ package.json Scripts anpassen

```json

   "scripts": {
    "dev": "bun build index.ts ./src/**/*.ts --outdir ./dist  --watch",
    "build": "bun build index.ts ./src/**/*.ts --outdir ./dist --minify"
  },

```

---

### 4️⃣ Optional: Styling-Framework wählen

Du kannst **eine** der folgenden Optionen nutzen:

#### 🟦 Tailwind CSS

```html
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
</head>
```

#### 🟢 Bootstrap

```html
<script
  src="https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js"
  integrity="sha384-I7E8VVD/ismYTF4hNIPjVp/Zjvgyol6VFvRkX/vR+Vc4jQkC+hVqc2pM8ODewa9r"
  crossorigin="anonymous"
></script>
<script
  src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.min.js"
  integrity="sha384-G/EV+4j2dNv+tEPo3++6LCgdCROaejBqfUeNjuKAiuXbjrxilcCdDz6ZAVfHWe1Y"
  crossorigin="anonymous"
></script>
```

#### ⚪ Pure CSS

Erstelle einfach eine Datei `style.css` und binde sie in `index.html` ein:

```html
<link rel="stylesheet" href="./css/style.css" />
```

---

## 💻 Beispielstruktur in `src/`

### 🔹 `src/api/fetchRecipes.ts`

```typescript
import { Recipe } from "../types/recipe.js";

export async function fetchRecipes(): Promise<Recipe[]> {
  const res = await fetch("https://dummyjson.com/recipes");
  const data = await res.json();
  return data;
}
```

### 🔹 `src/components/template.ts`

```typescript
import { Recipe } from "../types/recipe.js";

export function recipeCardTemplate(recipe: Recipe): string {
  return `
    <div class="bg-white rounded-xl shadow-lg hover:scale-[1.02] transition duration-300 overflow-hidden">
      <img src="${recipe.image}" alt="${
    recipe.name
  }" class="w-full h-48 object-cover" />
      <div class="p-4">
        <h3 class="text-lg font-semibold text-gray-900">${recipe.name}</h3>
        <p class="text-sm text-indigo-600">${recipe.mealType.join(", ")}</p>
      </div>
    </div>
  `;
}
```

### 🔹 `src/index.ts`

```typescript
import { fetchRecipes } from "./api/fetchRecipes";
import { recipeCardTemplate } from "./components/template";

funktion main () {
   ....
}
main()
// ## oder auch
// ## Starte die Anwendung, sobald das Dokument geladen ist
document.addEventListener("DOMContentLoaded", main);

```

---

## 🌐 Starten des Projekts

```bash
bun run dev
# oder
bun dev
```

Öffne dann **`index.html`** im Browser.
Die Seite lädt die Rezepte automatisch und zeigt sie als responsive Karten an.

---

## Referenz

- [Get started with Bootstrap](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
- [Get started with Tailwind CSS](https://tailwindcss.com/docs/installation/play-cdn)
- [Api für Rezepte](https://dummyjson.com/recipes)
- [Recipes - Docs](https://dummyjson.com/docs/recipes)
