# `useContext` und `localStorage`

**Problem ohne Context + localStorage**

- Theme (`light`/`dark`) geht nach Reload verloren.
- Props müssen durch viele Komponenten gereicht werden (Prop Drilling)

## 1. `useContext`

- `useContext`ist fantastisch für einen leichten globalen Zustand.
  - ThemeWechsel(`dark/light`)
  - Sprachlicher/lokaler Kontext
  - Einfaches Authentifizierungsbenutzerobjekt (schreibgeschützt)

---

### 1.1 **Syntax** am Beispiel **Theme**

```tsx
import { createContext, useContext, useState, type ReactNode } from "react";

//## 1.Typ-definition
type ThemeContextType = {
  theme: string;
  toggleTheme?: () => void;
};
type Theme = "light" | "dark";

//## 2.context erstellen
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

//## 3. Logik
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState<Theme>("light");

  // ## 3.1 Methode für die Abwicklung
  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
// ### 4. Custom hook, um später zu verwenden(consumieren)
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw Error("useTheme liegt nicht vor");
  return context;
};
```

**Stolpernsteine:**

- Context ohne klare Typen (TypeScript) : ` const ThemeContext = createContext(null);` ❌

## 2. LocalStorage `localStorage(key, value)`: Persistenz

Diese Eigenschaft ermöglicht es JavaScript-Websites und -Apps, Schlüssel-Wert-Paare ohne Ablaufdatum im Webbrowser zu speichern. Das bedeutet, dass die gespeicherten Daten auch dann erhalten bleiben, nachdem der Benutzer den Browser geschlossen oder den Computer neu gestartet hat[2].

- Dient zum Speichern und Abrufen von (Persistenz)
- Nicht geeignet für größe Datensätze
- Nicht für sensible Daten geeignet.
- Läuft synchron
- Die Daten bleiben im LocalStorage gespeichert.

### 2.1 Zugriff auf `localStorage`

- Zum Speichern kann man in einer Hilfsvariable Speichern, um sie global zu verwenden.
  ```tsx
  const localStorageKey = "app_theme";
  ```
- **_`setItem()`:_** Fügt Schlüssel und Wert hinzu zu `localStorageKey`. Sie benötigt zwei Parameter:

  - einen Schlüssel und
  - einen Wert

  ```ts
  // ## Bsp.

  localStorage.setItem(localStorageKey, JSON.stringify(theme));
  ```

- **_`getItem()`:_** Ruft Elemente ab/holt sie sich von `localStorageKey`. Diese Methode akzeptiert nur einen Parameter.
  ```tsx
  // ## Bsp..
  const storedTheme = localStorage.getItem(localStorageKey);
  ```
- **_`removeItem()`:_** Entfernt ein Element aus `localStorage`
- **_`crearItem()`:_** Löscht alle Daten von `localStorage`

### 2.2 Anwendung

`localStorage` ist eine Browser-eigene Funktion und perfekt geeignet, wenn ich Daten auch nach Seitenneuladungen beibehalten möchte...[1]:

**Typische Stolpersteine**

- Side Effects im Render ( z.B. Zugriff auf localStorage) ❌
- Fehlende Dependency Array bei useEffect ( z.B. `useEffect(()=> {...})` ❌)

## 3. `useContext` und `localStorage` kombinieren

`useContext` und `localStorage` werden kombiniert, um Zustände auch nach einem Seitenneuladen zu erhalten.

(z.B. Dark Mode, User-logings). Dies nennt man **Zustandspersisitenz**

- Ohne `localStorage` geht der im `useContext` gespeicherte State nach einem Refresh verloren.
  - useContext verwaltet den Zustand zur Laufzeit.
- Durch die Kombination nutzen wir den Browser-Speicher als **persistente Sicherung** des States.
  - localStorage sorgt dafür, dass der Zustand Reloads überlebt.

---

### 3.1 Datenfluss (Arbeitsweise) am Beispiel Theme

1. **Initialisierung:** Beim Laden der App prüfen wir: "Gibt es schon Daten im `localStorage`?"

   - **(Clean Code):** Der Lazy Initializer (die Funktion innerhalb von useState) sorgt dafür, dass der Zugriff auf den Speicher nur **ein einziges Mal** beim Start der App passiert und nicht bei jedem **Re-Render**.

   ```tsx
   // ## Typisierung
   type Theme = "dark" | "light";
   // ## Hilfsvariable
   const localStorageKey = "theme";

   // ## Globale usState mit Lazy Initializer
   const [theme, setTheme] = useState<Theme>(() => {
     const savedTheme = localStorage.getItem(localStorageKey);
     if (savedTheme === "dark" || savedTheme === "light") {
       return savedTheme;
     }
     return "light";
   });
   ```

2. **Synchronisation:** Sobald sich der State im Context ändert, schreiben wir den neuen Wert sofort in den `localStorage`.

   - `useEffect` sorgt dafür, dass die Daten während der Nutzung(**Reagiert auf State-Änderung**) aktuell bleiben.
   - `useEffect` ist dein **"Wächter"**:
   - Beobachtet `theme`
   - Greift nur ein, wenn sich etwas ändert

   ```tsx
   // ## 1. Reagiert nur, wenn sich theme ändert
   // ## 2. Sobald ein Nutzer zum Beispiel auf einen Dark-Mode-Button klickt und setTheme("dark") ausgelöst wird, wird der State in React geändert.
   // ##  3. Synchronisation: React rendert die Komponenten neu und führt danach diesen useEffect aus.
   useEffect(() => {
     localStorage.setItem(localStorageKey, theme);
   }, [theme]); // Läuft jedes Mal, wenn 'theme' sich ändert
   ```

---

### **Zussamengefassung** _useContext und locaStorage_

> State ändert sich → React rendert → `useEffect` synchronisiert
> Kein Side Effect im Render
> Kein Side Effect im Event-Handler
> Side Effects nur in `useEffect`

## Referenz

1. [Redux vs useContext vs localStorage — What I Use and When](https://javascript.plainenglish.io/redux-vs-usecontext-vs-localstorage-what-i-use-and-when-c670244275c5)
2. [localStorage in JavaScript: A complete guide](https://blog.logrocket.com/localstorage-javascript-complete-guide/)
3. [Window: localStorage-Eigenschaft](https://developer.mozilla.org/de/docs/Web/API/Window/localStorage)

**Videos**

- [Dieser Context-API-Fehler ruiniert Ihre gesamte React-App (alle Komponenten werden neu gerendert)](https://www.youtube.com/watch?v=16yMmAJSGek&t=38s)
- [Alle React Hooks in 12 Minuten erklärt](https://www.youtube.com/watch?v=LOH1l-MP_9k)
- [Meistern Sie React Hooks auf einfache Weise | useContext ](https://www.youtube.com/watch?v=n7xQVRpYHYY)
- [How to Save React State to Local Storage (with Context API)](https://www.youtube.com/watch?v=siVVovFRzfw)
