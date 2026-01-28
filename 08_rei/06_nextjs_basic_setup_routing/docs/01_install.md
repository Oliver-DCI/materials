## 1. Erstelle eine neue Next.js-App mit Bun

### 1.1. System-Check

- Node.js installiert?
- Editor bereit?

### 1.2. Projekt erstellen

Verwende die interaktive Befehlszeilenschnittstelle (CLI), um eine neue **Next.js-Anwendung** zu erstellen. Dadurch wird ein neues Next.js-Projekt erstellt und die Abhängigkeiten werden automatisch installiert.

- Öffne dein Terminal im gewünschten Ordner und gib ein:

```bash
# with Bun
bun create next-app@latest my-app
cd my-app
bun dev


# with NPM
npx create-next-app@latest my-app
cd my-app
npm run dev

```

### 1.3. Starte den Enwicklungsserver

- Wechsle in das Projektverzeichnis und starte den Entwicklungsserver mit Bun oder NPM.

  ```bash
    bun dev
    npm run dev
  ```

- Öffne `http://localhost:3000` in deinem Browser.
  - Siehst du die Next.js Startseite? **Glückwunsch!**

- Dadurch wird der Next.js-Entwicklungsserver mit der Bun-Laufzeitumgebung gestartet.

- Alle Änderungen, die du vornimmst,`app/page.tsx` werden im Browser sofort neu geladen.

## 2. Welche option soll ich wählen?

![alt text](../assest/choose_option.png)

- (Yes/No)**empfohlene Auswahl ( use recommended defaults)**,
- (Yes/No) **(reuse previos settings)**,
- (Yes/No)**manuelle Auswahl (customize settings)**,

### Empfehlung:

| Option             | Empfehlung      | Warum für ?                                                                                        |
| ------------------ | --------------- | -------------------------------------------------------------------------------------------------- |
| **TypeScript**     | **Yes**         | Standard in der Industrie; bietet hervorragende Autovervollständigung.                             |
| **ESLint**         | **Yes**         | Hilft den Studis, sauberen Code zu schreiben und Fehler früh zu finden.                            |
| **React Compiler** | **Yes**         | Das ist das neue Highlight in Next.js 15/16. Es erspart das manuelle `useMemo` / `useCallback`.    |
| **Tailwind CSS**   | **Yes**         | Da sie es bereits kennen, ist es die effizienteste Art zu stylen.                                  |
| **src/ directory** | **Yes**         | Schafft Ordnung. Der Konfigurations-Kram bleibt außen, der Code ist sauber im `src`.               |
| **App Router**     | **Yes**         | **Absolut essenziell.** Das ist die moderne Architektur (Server Components), die du lehren willst. |
| **Import Alias**   | **Yes (`@/*`)** | Verhindert hässliche Pfade wie `../../components`. Man schreibt einfach `@/components`.            |

---

## Referenz

- [Installation](https://nextjs.org/docs/app/getting-started/installation)

---

<div align="center">
  <a href="../README.md">⬅️ Go home 🏠</a>
</div>

---
