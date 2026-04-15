# Qualität sichern mit Supertest, Vitest & TypeScript

![alt text](./assesst/intro_image.png)

## Lernziele

Am Ende dieses Tages werdet ihr in der Lage sein, automatisierte Unit-Tests für eure Geschäftslogik zu schreiben und zu verstehen, wie diese Tests als „Gatekeeper“ in einer CI/CD-Pipeline fungieren, um fehlerhafte Deployments zu verhindern.

## 📖 Warum testen wir in DevOps?

In der manuellen Welt (Tag 1) haben wir die App kurz im Browser aktualisiert und gehofft, dass alles geht. In der DevOps-Welt übernehmen Maschinen das für uns:

1. **Vertrauen in Automatisierung:** Ohne Tests können wir nicht automatisch deployen. Nur "grüne" Tests geben der Pipeline das Signal: "Dieser Code ist sicher für den Kunden."

2. **Regressionsschutz:** Wenn wir ein neues Feature (Tag 2) einbauen, stellen Tests sicher, dass wir dabei keine alten Funktionen kaputtmachen.

3. **Dokumentation:** Ein guter Test beschreibt genau, was der Code tun soll. Er ist die ehrlichste Dokumentation für das Team.

## 1. Unser Werkzeugt Vitest

Wir nutzen Vitest, die moderne Testing-Lösung, die perfekt in unser Ökosystem passt.

- **Native ESM & TS Support:** Vitest „spricht“ TypeScript nativ. Wir müssen keine mühsamen Transformer konfigurieren – es funktioniert einfach mit Bun und Next.js.

- **Vite-Powered Speed:** Vitest ist extrem schnell, da es nur die Dateien testet, die sich seit dem letzten Mal geändert haben (HMR - Hot Module Replacement).

- **Jest-Kompatibilität:** Fast alle Befehle, die man von _Jest_ kennt, funktionieren auch hier. Ihr lernt also einen Industriestandard.

- **Watch-Mode:** Vitest bleibt im Hintergrund aktiv und gibt euch sofort Feedback, während ihr tippt. Das ist wie ein Co-Pilot für eure Code-Qualität.

### 1.1 Der DevOps-Transfer: "Shift Left"

Erinnert euch an das Quiz von gestern: Shift Left bedeutet, Fehler so früh wie möglich zu finden.

1. **TypeScript** findet Syntaxfehler beim Tippen.

2. **Supertest** findet Logikfehler beim REST-API.

3. **Vitest** findet Logikfehler beim Speichern.

4. **GitHub Actions (Tag 5)** lässt diese Tests später automatisch bei jedem Pull Request laufen.

## 2. Testing in der DevOps-Kette

Bevor Code live geht, muss er die Qualitätskontrolle bestehen. In der Pipeline ist ein fehlgeschlagener test ein **"Stop-Signal"**- der Code wird nicht ausgeliefert.

- **Unit Tests:** Prüfen reine Logik (z.B. Berechnungen in `src/utils`). Sie sind extrem schnell.

- **Component Tests:** Prüfen das UI (_React + Tailwind_). Wir simulieren einen Browser mit `JSDOM`.

**Was genau testen wir?**

- **Rendering:** Erscheint die Komponente überhaupt?
- **User Interactions:** Was passiert beim Klick?
- **Styling:** Werden die richtigen Tailwind-Klassen (z.B. Farben) angewendet?
- **Bug Prevention:** Fehler finden, bevor der User sie findet.

---

### 2.1 Vorbereitung & Installation

Wir nutzen Bun für die Installation. Diese Tools bilden unser Test-System:

```bash
bun add -d vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom
```

### 2.2 Die Konfiguration (`vitest.config.ts`)

Erstelle diese Datei im Hauptverzeichnis. Sie sagt Vitest, wie es mit Next.js und TypeScript umgehen soll:

```ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom", // Simuliert den Browser
    globals: true, // 'describe' & 'it' ohne Importe nutzen
    setupFiles: "./vitest.setup.ts", // Lädt zusätzliche Tools vor jedem Test
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"), // Support für Next.js Aliase
    },
  },
});
```

### 2.3 Das Setup-Skript (`vitest.setup.ts`)

Damit wir einfache Befehle nutzen können wie `expect(...).toBeInTheDocument()`, müssen wir die Testing-Library erweitern:

```ts
// vitest.setup.ts
import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Nach jedem Test den DOM aufräumen
afterEach(() => {
  cleanup();
});
```

### 2.4. Der Magic Trick: `Package.json` Scripts

Passe deine Scripte an:

```json
"scripts": {
  "test": "vitest", // Für die Pipeline (einmal durchlaufen)
  "test:watch": "vitest --watch", // Für die Entwicklung
  "test:ui": "vitest --ui"
}
```

---

### Zusammenfassung

| Test-Typ       | Werkzeuge    | Umgebung | Ziel                         |
| :------------- | :----------- | :------- | :--------------------------- |
| **Logik**      | Vitest       | Node.js  | Korrekte Berechnung / Daten  |
| **Komponente** | Vitest + RTL | JSDOM    | Korrektes HTML / Interaktion |

#### Testing in DevOps: Workflow

1. Entwickler schreibt Code ✍️
2. Tests werden geschrieben (Vitest / Supertest) 🧪
3. Code wird gepusht (Git)
4. CI/CD Pipeline startet automatisch
5. Tests laufen automatisch
6. Nur fehlerfreier Code wird deployed 🚀

## 3. 📝 Interaktive Übungen

### Aufgabe 1: Unit Test & Floating-Point (Math)

1.  Erstelle `src/utils/sum.ts` mit deiner `add`-Funktion.
2.  Erstelle `src/utils/sum.test.ts`.
3.  **Herausforderung:** Teste `add(0.1, 0.2)`.
    - _Wichtig:_ Nutze `expect(add((1, 2).toBe(3)`, da `1 + 2` in JS `3` ergibt!

### Aufgabe 2: Logic Testing (Price Formatter)

1.  Erstelle `src/utils/price.ts`.
2.  Schreibe `formatPrice(amount: number)`, die z.B. `100` in `"100,00 €"` verwandelt.
3.  Erstelle `src/utils/price.test.ts`. Prüfe:
    - Werden Nachkommastellen korrekt gerundet?
    - Wird das Euro-Symbol angehängt?

### Aufgabe 3: UI-Testing (React + Tailwind)

1.  Erstelle `src/components/Badge.tsx`.
2.  Die Komponente erhält ein Prop `status`:
    - `status="active"` ➔ Klasse `bg-green-500`
    - `status="error"` ➔ Klasse `bg-red-500`
3.  Erstelle `src/components/Badge.test.tsx`.
4.  **Testziel:** Nutze `render(<Badge status="active" />)` und prüfe:
    ```ts
    const badge = screen.getByText(/active/i);
    expect(badge).toHaveClass("bg-green-500");
    ```

## Aufgabe

- [260415-devops-testing-vitest](https://classroom.github.com/a/d6ut3cqs)

### Referenz Nodejs

- [Test runner](https://bun.com/docs/test)
- [Jest](https://jestjs.io/docs/getting-started)
- [Is Bun Ready for Unit Testing?](https://www.youtube.com/watch?v=_OStskZtLy0)
- [Wie man Tests mit Bun durchführt](https://www.educative.io/answers/how-to-run-tests-with-bun)

### Referenz React

- [Testing React components with Bun](https://natt.sh/blog/2024-12-09-testing-react-components-bun)
- [Testing a Next.js App with React Testing Library & Jest](https://www.youtube.com/watch?v=XTNqyEBPAFw)
- [React Testing for Beginners: Start Here!](https://www.youtube.com/watch?v=8Xwq35cPwYg)
- [react-testing-starter](https://github.com/mosh-hamedani/react-testing-starter)
