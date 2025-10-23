# Express-Routing mit TypeScript & Bun: Modularisierung

**Lernziel**

- Entwicklungsumgebung einrichten
- Grundlegendes Routing definieren
- Modularität und Controllers-Pattern

Heute setzen wir einen eigenen Server nach modernsten Standards auf, **mit klarem Fokus auf Struktur** und **Modularisierung**. Wir lernen nicht nur, wie du **Express-Routen** in der Bun-Umgebung definierst, sondern implementieren konsequent das **Controller-Pattern**. Dieses Muster trennt die Routendefinitionen von der Geschäftslogik, macht deinen Code **_widerstandsfähig_** gegen **Komplexität** und bereitet deine API **_optimal_** auf **zukünftiges Wachstum** vor.

## 1\. Empfohlene Projektstruktur 🏗️

Eine gängige und saubere Struktur für ein Express-Projekt mit Bun und TypeScript sieht so aus:

```bash
/
├── index.ts        # Hauptdatei, die den Server startet
├── package.json
├── bun.lockb
├── tsconfig.json
├── .env
├── src/            # Alle Geschäftslogik hier
│   ├── controllers/
│   │   └── productController.ts # Logik für Projekt
│   ├── routes/
│   │   └── productRouter.ts   # Importiert Controller
│   ├── db/                   # Database
│   ├── middleware/           # middleware
│   ├── types/                # Types products, users, usw.
│   └── utils/                # fs-users
```

---

### 1\.1 Controller-Datei(Logik)

Der Controller definiert nur die Funktionen, die die Anfrage verarbeiten und eine Antwort zurücksenden.

**Beispiel**

```ts
// ## ./src/controllers/ProduktController.ts
import { Request, Response } from "express";

// ## Funktion zur Verarbeitung einer GET-Anfrage für alle Produkte
export const getAllProducts = (req: Request, res: Response): void => {
  res.status(200).json(products);
};

// ## Funktion zur Verarbeitung einer GET-Anfrage für einen bestimmten Benutzer
export const getProductById = (req: Request, res: Response): void => {
  const userId = req.params.id;
  // ## Logik
  res.status(200).json({ message: "successfully", user });
};
```

### 1\.2 Routes-Datei

```ts
// ## ./src/routes/ProduktRouterr.ts
import { Router } from "express";
// Importiere die Funktion aus dem Controller

import {
  getAllProducts,
  getProductById,
} from "../controllers/userController.ts";

const router: Router = Router();

// Route: GET /products
router.get("/", getProducts);

// Route: GET /products/:id
router.get("/:id", getProductById);

export default router;
```

## 2\. Warum `index.ts` außerhalb von `src` besser ist

Die Platzierung der Startdatei (`index.ts` oder `server.ts`) außerhalb des Hauptquellcode-Ordners (`src/`) ist eine gängige Konvention in vielen modernen JavaScript/TypeScript-Projekten.

Der Hauptgrund dafür ist, dass die Datei **`index.ts`** als Einstiegspunkt oder **Bootstrapper** des gesamten Projekts dient.

Hauptgründe für die Platzierung außerhalb von **`src/`**

### 2\.1 Klare Trennung (Clear separation)

- **Lesbarkeit:** Die Wurzel des Projekts (`./index.ts`) zeigt sofort, wo die Anwendung beginnt. Es trennt den Konfigurations- und Start-Code klar von der Anwendungslogik (die sich in `src/` befindet).

  - Sie startet den Server,
  - konfiguriert die Middleware und
  - lädt die Routen.

- **Bootstarpper:** `index.ts` enthält in der Regel nur den Code zum Initialisieren der Anwendung (z.B. **_Express-App_** `erstellen`, **_Middleware_** `laden`, **_Datenbankverbindung_** `herstellen` und den **_Server_** `starten`). Die tatsächliche Geschäftslogik (Controller, Services, routes) ist in `src/` gekapselt.

### 2\.2 Standard-Konvention

- **Build-Prozesse:** Viele Build-Tools, Bundler (wie **_Webpack_**, usw.) und Laufzeiten (wie **_Node.js_**, **_Bun_**) suchen standardmäßig nach `index.js` oder `index.ts` im Projekt-Root oder im Ausgabeordner (z.B. `dist/`). Wenn du die Datei direkt im Root ablegst, ist der **_Pfad_** in der `package.json` und in den Konfigurationsdateien kürzer und eindeutiger (z.B. `"start"`: `"bun --watch ./index.ts"`).

### 3\. Kompatibilität (Build-Prozess)

- Der Ordner **`src`** (source) wird als Platz für den **Quellcode** der Anwendung betrachtet – also alles, was kompiliert, gebündelt und später in die Produktion verschoben wird.

- Die Startdatei selbst wird manchmal eher als Konfigurations-Wrapper oder Umgebungseinstiegspunkt betrachtet, der diese Quelle nutzt.

---
