### Routing in Next.js

In Next.js 15 hast du keine Wahl mehr – du musst asynchron arbeiten, wenn du auf params zugreifen willst. Es gibt aber zwei Wege, je nachdem, ob du eine Server Component oder eine Client Component schreibst.

- **Dynamische Routen** erlauben es dir, Variablen in der URL zu haben **_(/blog/[slug])_**.
- **Wann du async/await** verwendest (Server Component)
  - **Wann:** Immer dann, wenn du Daten direkt vom Server (Datenbank, API) holen willst oder SEO-Vorteile brauchst.
  - **Vorteil:** Sicherer (API-Keys bleiben auf dem Server) und schneller für den User, da weniger JavaScript zum Browser geschickt wird.
