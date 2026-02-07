### 1. Globalen Typ erstellen

Erstelle eine Datei (z. B. `src/types/next.ts` oder direkt in deiner `lib/api.ts`).

```tsx
// src/types/next.ts

export type DynamicPageProps<T = { id: string }> = {
  params: Promise<T>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

```

* **Der Clou:** Durch `<T = { id: string }>` setzen wir `id` als Standard. Wenn dein Ordner aber `[slug]` oder `[isbn]` heißt, kannst du das einfach beim Benutzen überschreiben.

---

### 2. Den Typen in der Seite nutzen

Jetzt sieht deine `page.tsx` extrem aufgeräumt aus:

```tsx
import { DynamicPageProps } from "@/types/next";

// Standard nutzt "id"
export default async function Page({ params }: DynamicPageProps) {
  const { id } = await params;
  return <h1>Seite für ID: {id}</h1>;
}

// Falls der Ordner [slug] heißt, einfach überschreiben:
/*
export default async function SlugPage({ params }: DynamicPageProps<{ slug: string }>) {
  const { slug } = await params;
  return <h1>Beitrag: {slug}</h1>;
}
*/

```


---

<div align="center">
  <a href="../README.md">⬅️ Go home 🏠</a>
</div>

---
