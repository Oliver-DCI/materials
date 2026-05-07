# Projekt Coffeshop

## Die finale Ordnerstruktur

Stelle sicher, dass die Struktur so aussieht. Das ist der "Industry Standard" für Expo Router Projekte:

```bash
/app
  ├── (tabs)/              # Die Hauptansichten
  │    ├── _layout.tsx     # Definiert die Tab-Bar & Icons
  │    ├── index.tsx       # Tab 1: Menü (Kaffee-Liste)
  │    └── cart.tsx        # Tab 2: Warenkorb
  └── _layout.tsx          # Der globale Wrapper (WICHTIG!)
/components
  └── CoffeeCard.tsx       # Die "Schablone" für ein Getränk
/context
  └── OrderContext.tsx     # Das "Gehirn" der App (State)
```

---

## Schritt-für-Schritt Anleitung

### Schritt 1: Den Context (Das Gehirn) anlegen

Erstelle `context/OrderContext.tsx`. Hier definierst du, wie die Daten gespeichert werden.

- **Wichtig:** Der Hook **muss** mit `use...` beginnen (z.B. `useCoffeeOrder`), damit React die Seite automatisch aktualisiert!

### Schritt 2: Den Provider einbinden (Die Verbindung)

Gehe in die **globale** `app/_layout.tsx`.

- Hier importierst du den `OrderProvider`.
- Du umschließt den `<Stack />` mit dem Provider.
  > **Merke:** Nur was _innerhalb_ des Providers liegt, kann später auf den Warenkorb zugreifen.

### Schritt 3: Die UI-Komponente bauen

Erstelle `components/CoffeeCard.tsx`.

- Diese Komponente empfängt Daten (`name`, `price`, `icon`) über **Props**.
- Beim Klick auf den Button ruft sie `addToCart` aus deinem Context auf.

### Schritt 4: Das Menü rendern (Tab 1)

In `app/(tabs)/index.tsx`:

- Erstelle ein Array mit deinen Kaffees (`const MENU = [...]`).
- Nutze `.map()`, um für jedes Item im Array eine `<CoffeeCard />` anzuzeigen.

### Schritt 5: Den Warenkorb anzeigen (Tab 2)

In `app/(tabs)/cart.tsx`:

- Nutze deinen Hook (z.B. `useCoffeeOrder`), um das `cart`-Array zu holen.
- Verwende eine `<FlatList />`, um die bestellten Artikel untereinander anzuzeigen.
- Berechne die Gesamtsumme mit `.reduce()`.

---

## Warum machen wir das so?

1.  **Zentraler State:** Ohne Context müssten wir die Daten mühsam "hoch- und runterreichen". Der Context ist wie eine Cloud, auf die jeder Tab zugreifen kann.
2.  **Reaktivität:** Durch den Namen `useCoffeeOrder` weiß React: "Wenn im Context ein Kaffee dazukommt, muss ich im Warenkorb-Tab sofort die Anzeige erneuern."
3.  **Sauberer Code:** Logik (Context), Design (Components) und Seiten (Tabs) sind getrennt. Wenn du später ein neues Getränk hinzufügst, musst du nur das Array im Menü ändern.

## Data für das Projekt

```ts
const DATA = [
  { id: "1", name: "Cappuccino", price: 3.5, icon: "☕" },
  { id: "2", name: "Espresso", price: 2.0, icon: "⚫" },
  { id: "3", name: "Flat White", price: 4.0, icon: "🥛" },
  { id: "4", name: "Latte Macchiato", price: 4.5, icon: "🧋" },
  { id: "5", name: "Americano", price: 2.5, icon: "☕" },
  { id: "6", name: "Mocha", price: 4.8, icon: "🍫" },
  { id: "7", name: "Iced Coffee", price: 3.8, icon: "🧊" },
  { id: "8", name: "Cold Brew", price: 4.2, icon: "❄️" },
  { id: "9", name: "Chai Latte", price: 4.3, icon: "🍵" },
  { id: "10", name: "Hot Chocolate", price: 3.9, icon: "🍫" },
];
```
