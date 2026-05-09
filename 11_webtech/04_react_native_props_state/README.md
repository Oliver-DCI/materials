# React Native: Props, useContext & Navigation

![alt text](./assesst/compare_tools.png)

## Lernziele

![Image React Native](https://reactnative.dev/img/homepage/dissection.png)

- **Komponenten-Architektur:** Den Unterschied zwischen Layout- (`Stack`, `Tabs`) und Daten-Komponenten (`FlatList`) verstehen.

- **State Management:** Globale Daten mit `useContext` verwalten, statt sie mühsam durch alle Ebenen zu reichen ("Prop Drilling").
- **Datenfluss:** Daten mittels **Props** von einer Eltern- an eine Kind-Komponente übergeben.
- **Reaktivität & Immutability:** Verstehen, warum man Arrays im State kopieren muss (`[...]`), damit die App sich aktualisiert.
- **Naming Conventions:** Warum Hooks zwingend mit `use` beginnen müssen.

---

## 1. Die "Big Five" Komponenten

Um Apps zu bauen, muss man den Unterschied zwischen **Layout-Navigation** und **Daten-Anzeige** verstehen.

### a) `Stack` (Der Stapel)

- **Aufgabe:** Hierarchische Navigation. Neue Screens werden "oben drauf" gelegt.
- **Metapher:** Ein Stapel Spielkarten. Man geht "tiefer" hinein und wieder zurück.

### b) `Tabs` & `Tabs.Screen` (Die Registerkarten)

- **Aufgabe:** Parallele Navigation zwischen Hauptbereichen (meist unten am Bildschirm).
- **Einsatz:** Wechsel zwischen _Menü_ und _Warenkorb_.

### c) `ScrollView` vs. `FlatList` (Das Scroll-Duell)

- **`ScrollView`:** Lädt **alles** sofort. Gut für statische Seiten (Texte, Einstellungen).
- **`FlatList`:** Lädt nur, was man sieht (**Lazy Loading**). Unverzichtbar für lange Listen (Produkte, Bestellhistorie).

---

## 2. Neue Erkenntnisse mit diesem Projekt gewinnen (Best Practices)

Hier sind die Punkte, die oft zu Fehlern führen und die man durch dieses Projekt meistert:

### a) Die "use"-Regel für Hooks

React ist sehr streng: Eigene Hooks (Funktionen, die auf den Context oder State zugreifen) **müssen** mit `use` beginnen (z. B. `useCoffeeOrder`).

- **Erkenntnis:** Ohne das `use`-Präfix erkennt React die Verbindung zum State nicht und löst kein **Re-Rendering** (Neuzeichnen der Seite) aus. Die Liste bleibt leer, obwohl Daten da sind.

### b) State-Immutability (Unveränderlichkeit)

Man darf ein Array im State nicht mit `.push()` verändern.

- **Richtig:** `setCart((prev) => [...prev, newItem]);`
- **Erkenntnis:** Nur wenn React eine **Kopie** (ein neues Objekt) erhält, bemerkt es die Änderung und aktualisiert das UI.

### c) Der Context-Scope (Der Sendemast)

Der `OrderProvider` ist wie ein Radiosender. Er muss in der `_layout.tsx` ganz oben stehen.

- **Erkenntnis:** Nur Komponenten, die "unter" dem Provider im Baum liegen, können die Daten empfangen. Liegt der Provider falsch, bleibt die App stumm.

### d) Dynamische Listen mit `.map()`

Statt jede Karte einzeln zu schreiben, nutzen wir ein Array von Objekten.

- **Erkenntnis:** Das trennt **Daten** (unser Menü-Array) von der **Logik** (unsere CoffeeCard). Das macht die App skalierbar – egal ob 4 oder 400 Kaffeesorten.

---

## Zusammenfassung

1.  **Datenquelle:** Ein Array von Kaffee-Objekten im Menü.
2.  **Aktion:** Der Nutzer klickt auf eine Karte -> `addToCart` wird gerufen.
3.  **Zentrale:** Der `OrderProvider` nimmt das neue Item, kopiert das Array und speichert es global.
4.  **Reaktion:** Alle Screens, die `useCoffeeOrder` nutzen, werden von React informiert und zeichnen sich mit den neuen Daten blitzschnell neu.

### Keine HTML-Tags mehr

| Web (Next.js)    | React Native  | Beschreibung                                                |
| ---------------- | ------------- | ----------------------------------------------------------- |
| `<div>`          | `<View>`      | Das Basis-Containerelement (Flexbox standardmäßig).         |
| `<span>` / `<p>` | `<Text>`      | Jeglicher Text **muss** in einem Text-Tag stehen.           |
| `<img>`          | `<Image>`     | Für Bilder (Lokal oder via URL).                            |
| `<ul>`/`<li>`    | `<FlatList>`  | Optimiert für mobile Performance (Lazy Loading von Listen). |
| `<a>`            | `<Pressable>` | Für Klicks/Touches.                                         |

---

## Links und Referenzen

- [Kernkomponenten und APIs](https://reactnative.dev/docs/components-and-apis)
- [React Native : FlatList](https://reactnative.dev/docs/flatlist)
- [react Native : ScrollView](https://reactnative.dev/docs/scrollview)
- [Creating a first React Native (Expo) app as a React Developer.](https://medium.com/@denbasyrov/creating-a-first-react-native-expo-app-as-a-react-developer-6a4b7cc51aa7)
- [React Native for Dummies 2026 – Full Beginner Crash Course](https://www.youtube.com/watch?v=BUXnASp_WyQ)
