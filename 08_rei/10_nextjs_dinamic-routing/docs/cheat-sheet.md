## 📝 Merkzettel (Cheat Sheet)

- 📂 `app/` — Das Herzstück: Hier entstehen deine Seiten & Routen.
- 📂 `[id]/` — **Eckige Klammern** machen einen Ordner dynamisch (Platzhalter `[name]`, [id]).(**!\***)
- 📂 `[slug]/` — **Eckige Klammern** machen einen Ordner dynamisch (Platzhalter).
- 📄 `page.tsx` — Die eigentliche Seite einer Route.
- 📦 `params` — Ein **Promise**, das die Werte aus der URL enthält.
- ⚡ `generateStaticParams` — Der Turbo-Modus: Rendert dynamische Seiten schon beim Build-Prozess vor.
  Diese funktioniert nur auf dem Server.

**Achtung**
Die `id` müssen wir zum Typ **Int** umwandeln, also `parseInt(id)`

---

<div align="center">
  <a href="../README.md">⬅️ Go home 🏠</a>
</div>

---
