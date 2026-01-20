# Modul React & TypeScript & Bun

## Grundlagen für Frontend mit der Bibliothek React

### Was ist React?

React ist eine JavaScript-Bibliothek zur Entwicklung von Benutzeroberflächen.
Die UI wird aus Komponenten aufgebaut, die ihren eigenen Zustand verwalten.

### Was ist TypeScript?

TypeScript ist eine Erweiterung von JavaScript mit statischer Typisierung.
Es hilft, Fehler frühzeitig zu erkennen und Code lesbarer zu machen.

#### Warum TypeScript in React?

- Weniger Laufzeitfehler
- Bessere Autovervollständigung
- Klare Schnittstellen

#### Typische TypeScript-Elemente

- `type` / `interface`
- optionale Props (`?`)
- Typinferenz (`useState(0)`), `useState<number>(0)`, `useState<string>("")`

### Was ist Bun?

Bun ist ein moderner JavaScript-Runtime und Package Manager.
Er ist:

- sehr schnell
- kompatibel mit Node.js
- gut geeignet für moderne React-Projekte

## React

### Komponente -- Kleine UI-Bausteine

- Eine Komponente ist eine Funktion, die JSX zurückgibt.
- Komponenten sind wiederverwendbare Teile der UI (Button)
- Die Komponeneten ist unabhängig und konfigurierbar
- Komponenten sind wie Lego-Steine der UI

### Props - "Parameter für Componenten"

- Props sind Werte , die von einer übergeordneten Komponente an einen untergeordnete weitergegeben werden (von Eltern zu Kind-Komponent übergeben).
- Props sind Parameter für UI-Teile
- Props machen komponenten flexible
- Sie sind only-Read

### State
- interner Zustand einer Komponente
- Jede Komponente kann eigenen Zustand halten
- Speicher der Komponenten bei jeder Änderung(automatisches RE-Rendering)

## Hook - Zustand
- `useState`, `useEffect` sind zentrale Hooks.
- `useContext` API Context
- `useReducer` Logik
- `userRef`
- Eigene Hooks `useShop`, `useForm`, usw.
