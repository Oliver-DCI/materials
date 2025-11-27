## Setup

### Vite

Bun installieren mit Typescript

1. bun create vite
2. typescript YES
3. rollup NO

```bash
bun create vite projectname

```

### Tailwindcss installieren für `bun`

1. **Instaliere Tailwind CSS**
   ```bash
    bun add tailwindcss @tailwindcss/vite
   ```
2. **Die Vite plugin konfigurieren**

   ```ts
   import { defineConfig } from "vite";
   import react from "@vitejs/plugin-react";
   // importiere Tailwindcss
   import tailwindcss from "@tailwindcss/vite";

   // https://vite.dev/config/
   export default defineConfig({
     plugins: [react(), tailwindcss()],
   });
   ```

3. **Tailwind CSS eintargen in der Datei `index.css`**
   ```css
   /* index.css*/
   @import "tailwindcss";
   ```

### Projekt | App starten

```bash
bun dev
```
