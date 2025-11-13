# Next.js & Bun

## Next.js Setup

```bash
bun create next-app  todo-backend
cd todo-backend
bun install
```

![Wähle die Einstellun aus](../assest/install-nextjs-bun.png)

| Optionen                                 | Empfehlung | Komentar                                                                                                                 |
| ---------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------ |
| **TypeScript**                           | Ja         | Sehr gut – bessere Typensicherheit und Skalierbarkeit.                                                                   |
| **ESLint**                               | Ja         | Standard und wichtiges Tool zur Code-Qualitätssicherung und Fehlervermeidung in TypeScript-Projekten.                    |
| **Would you like to use REact Compiler** | Ja         | um die Performance von React-Anwendungen automatisch zu optimieren.                                                      |
| **Tailwind CSS**                         | Nein.      | veraltet                                                                                                                 |
| **`src/` Directory**                     | Nein       | unser Fokus ist Backend Projektstruktur.                                                                                 |
| **App Router**                           | Ja         | Sehr gut – modernes (seit Next.js)Routing-System und das modern Next.js-Backend.                                         |
| **Turbopack**                            | Ja         | Turbopack ist schnell, aber noch experimentell. Bei Problemen kannst du später zu Webpack wechseln.                      |
| **Custom Import Alias**                  | No         | `@/` als Alias ist praktisch für Importe (z. B. `@/components/Button`). Lässt sich später in `tsconfig.json` einrichten. |

![Bild](../assest/install-nextjs-bun.png)

### Tailwind 4.0 installieren

1. **_Tailwind 4.0 für Next.js installieren_**

   ```bash
   bun add tailwindcss @tailwindcss/postcss postcss
   ```

2. Erstelle eine Datei Namens `postcss.config.mjs ` und füge darin folgenden Code ein:

```bash
  const config = {
    plugins: {
      "@tailwindcss/postcss": {},
    },
  };
export default config;
```

3. Importiere Tailwind CSS in die Datei-`/app/global.css`

```css
@import "tailwindcss";
```

### Projekt starten

```bash
bun run dev  ## oder bun dev
npm run start
npm run dev
```

## Ordnerstrktur für ein Todo-backend

```bash
.
├── app/                              # Next.js App Router
│   ├── api/                          # API-Endpunkte (Server Actions)
│   │   └── todos/
│   │       ├── route.ts              # GET (list) + POST (create)
│   │       └── [id]/
│   │           └── route.ts          # GET(id), PUT(id), DELETE(id)
│   │
│   ├── layout.tsx                    # Root Layout (Header/Footer)
│   ├── page.tsx                      # Hauptseite (zeigt Todos an)
│   ├── components/                   # UI-Komponenten (Client-Side)
│   │   ├── TodoList.tsx
│   │   ├── TodoItem.tsx
│   │   └── TodoForm.tsx
│   │
│   ├──  globals.css                  # CSS / Tailwind imports
│   │
│   │
│   └── utils/                        # (optional) Hilfsfunktionen
│       └── fetchTodos.ts             # Fetch-Wrapper für API-Aufrufe
│
│
├── public/                           # Bilder, Icons, statische Assets
│   └── favicon.ico
│
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
├── package.json
└── README.md


```

### Dateien verstehen

**Directories**

1. `public`
2. `src/app`

   - `layout.tsx`, definiert das Layout für die Route und ihre Unterrouten und der Name darf nicht geändert werden, **_(Muss vorhandne sein)_**
   - `page.tsx`, definiert den Inhalt der Seite Name darf nicht geändert werden, **_(Muss vorhandne sein)_**

## Params und Links für dynamische Routen `/todos/[id]` serverseitig für Todo

**Typische Anwendungsfälle:** ; Blog-Posts, userProfile, Produkseiten

```bash
## Bsp ohne `scr/`
app/
├── api/
│   └── todos/
│       ├── route.ts            # GET (list) & POST (create)
│       └── [id]/
│           └── route.ts        # GET(id), PUT(id), DELETE(id)
└── todos/
    └── [id]/
        ├── page.tsx            # Server component: /todos/:id (Detailseite)
        └── layout.tsx?         # optional: Layout für /todos/:id/*

```

Der Ordnername [id] ist ein Platzhalter — jede URL `/todos/<irgendwas>` landet in diesem Ordner.

**Params**
Man Benutzt params, um dinamische Routen zu definieren, dies bietet sich für Blogs, Todos, etc.

- Der `[id]`-Ordner ist ein Platzhalter: /blog/123, /blog/abc usw.
- Über `params.id` erhältst du die jeweilige URL-Variable im Code.

```tsx
// ## Der korrekte Kontext-Typ für dynamische Routen
type ITodoRouteContext = {
   // ## // Das params-Objekt ist ein Promise in Next.js (Version 14+)
  params: Promise < { id: string } >;
};
// ## GET:id - Logik
export async function GET(
  request: Request,

  context: TodoRouteContext
) { .... }

```

![mehr über Handler-Route](../docs/handler-routen.md)

## Referenz

- [Tailwind CSS für Next.js ](https://tailwindcss.com/docs/installation/framework-guides/nextjs)
- [So richten Sie das Next.js 15-Projekt mit Tailwind CSS v4 ein](https://www.youtube.com/watch?v=Jol0vCitur4)

- [suppressHydrationWarning. What is it?](https://dev.to/ramunarasinga/suppresshydrationwarning-what-is-it-2edd)
