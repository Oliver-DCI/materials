## Daten aktualisieren in Next.js

In Next.js kann man Daten mithilfe der **Serverfunktionen** von React aktualisieren.

####

"Eine Serverfunktion kann mithilfe der folgenden Funktion definiert werden:use serverDirektive. Sie können die Direktive am Anfang einer asynchronen Funktion platzieren, um die Funktion als Serverfunktion zu kennzeichnen, oder am Anfang einer separaten Datei, um alle Exporte dieser Datei zu kennzeichnen.[Erstellen von Serverfunktionen](https://nextjs.org/docs/app/getting-started/updating-data)"

**Beispiel**

```tsx
export async function createPost(formData: FormData) {
  "use server";
  const title = formData.get("title");
  const content = formData.get("content");

  // Update data
  // Revalidate cache
}

export async function deletePost(formData: FormData) {
  "use server";
  const id = formData.get("id");

  // Update data
  // Revalidate cache
}
```

### Links

- [Creating Server Functions - Form](https://nextjs.org/docs/app/getting-started/updating-data)

---

<div align="center">
  <a href="../README.md">⬅️ Go home 🏠</a>
</div>

---
