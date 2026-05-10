# ☕ Coffee Shop App

![alt text](./assesst/design_coffeeshop.png)

_My Modernes Coffee-Laden_

Ein modernes Coffee-Shop-Erlebnis, gebaut mit **React Native** und **Expo Router**. Dieses Projekt nutzt dateibasiertes Routing, globale State-Verwaltung und ein responsives Grid-Design, inspiriert von professionellen Coffee-Shop-Interfaces.

---

## Projektziel

- **Dynamic Routing:** Implementierung von dateibasierten Detailseiten (`[id].tsx`) analog zu Next.js-Standards.
- **State-Driven UI:** Tab-Navigation mit dynamischen Badges (Warenkorb-Zähler), gesteuert über den globalen `OrderContext`.
- **Advanced Layouts:** Performance-optimiertes Grid-Design mit zwei Spalten und horizontaler Filter-Bar für Produktkategorien.

---

## 1. Tech Stack

- **Framework:** React Native / Expo
- **Navigation:** Expo Router (v3)
- **Icons:** Expo Vector Icons (`Ionicons`)
- **State:** React Context API

### 1.1 Ordnerstruktur (Updated)

Die Struktur wurde erweitert, um lokale Assets und Styling-Konstanten sauber zu trennen:

```bash
/app
  ├── (tabs)               # Haupt-Navigation (Tabs)
  │    ├── _layout.tsx     # Tab-Konfiguration & Badge-Logik
  │    ├── index.tsx       # Menü: Grid-View mit Suche
  │    ├── cart.tsx        # Warenkorb
  │    └── favorites.tsx   # Favoriten
  ├── details              # Dynamisches Routing
  │    └── [id].tsx        # Detailansicht pro Produkt
  └── _layout.tsx          # Root-Wrapper (Context & Themes)
/assets
  ├── images               # Lokale Grafiken & App-Icons
/components
  ├── CoffeeGridItem.tsx   # Produktkachel mit Bild & Add-Button
  ├── CategoryBar.tsx      # Horizontale Filter-Leiste
  └── SearchHeader.tsx     # Header mit Logo, Suche & Profilbild
/constants
  └── Colors.ts            # Zentrales Farbschema (Kaffee-Braun/Beige)
/context
  └── OrderContext.tsx     # Globaler State (Warenkorb & Suche)
/data
  └── menuData.ts          # Zentraler Datenspeicher (Fake-DB)

```

---

## 2 Key Features & Implementierung

### 2.1 Dynamisches Routing (Next.js Style)

Jede Kachel im Menü verlinkt auf die Detailansicht:

- **Link:** `href={{ pathname: "/details/[id]", params: { id: item.id } }}`
- **Hook:** `useLocalSearchParams()` extrahiert die ID für den Daten-Lookup.

### 2.2 Tab-Navigation & Badges

- **Badge:** In der `(tabs)/_layout.tsx` wird `tabBarBadge: cart.length` genutzt, um die rote Anzahl der Artikel anzuzeigen.
- **Styling:** Das aktive Tab-Icon wird im spezifischen "BrewTime"-Braun (`#6F4E37`) hervorgehoben.

### 2.3 UI-Komponenten (Grid & Design)

- **FlatList Grid:** Realisierung des 2-Spalten-Layouts via `numColumns={2}`.
- **Visuals:** Abgerundete Ecken (`borderRadius: 25`) und weiche Schatten für die Produktkarten sorgen für den modernen Look.

---

## 3. Bilder in deine Komponente einbauen

Damit die Bilder so abgerundet und professionell aussehen, nutze diesen Style für deine Image-Komponente:

```ts
// In deiner CoffeeGridItem.tsx
import { Image, StyleSheet } from 'react-native';

<Image
  source={{ uri: item.imageUrl }}
  style={styles.coffeeImage}
  resizeMode="cover"
/>

const styles = StyleSheet.create({
  coffeeImage: {
    width: '100%',        // Füllt die Breite der Kachel aus
    height: 150,          // Feste Höhe für das Grid
    borderRadius: 20,     // Schön abgerundete Ecken wie im Bild
    marginBottom: 10,
  },
});
```

## 4. Navigation mit Expo Router

In diesem Projekt nutz den **Expo Router**, um zwischen den Kaffeesorten und dem Warenkorb zu navigieren. Es gibt zwei Wege, um Navigationsaktionen auszulösen:

### 4.1 Der `router` (Direkter Import)

Ideal für die Verwendung in kleineren Komponenten oder Hilfsfunktionen, ohne einen Hook initialisieren zu müssen. Dies verhindert oft Type-Konflikte in TypeScript.

**Beispiel: Navigation von der Kaffeekarte zur Detailseite**

```tsx
import { router } from "expo-router";
import { TouchableOpacity, Text } from "react-native";

const CoffeeItem = ({ id, name }) => (
  <TouchableOpacity onPress={() => router.push(`/details/${id}`)}>
    <Text>{name} ansehen</Text>
  </TouchableOpacity>
);
```

### 4.2 Der `useRouter` Hook

Dieser Hook wird innerhalb von funktionalen Komponenten verwendet. Er bietet die gleiche Funktionalität wie der direkte Import, ist aber der klassische "React-Weg".

**Beispiel: Button auf der Detailseite**

```tsx
import { useRouter } from "expo-router";
import { Pressable, Text } from "react-native";

export default function DetailScreen() {
  const router = useRouter();

  return (
    <Pressable onPress={() => router.back()}>
      <Text>Zurück zur Übersicht</Text>
    </Pressable>
  );
}
```

### 4.3 Key-Methoden im Überblick:

- `router.push('/path')`: Navigiert zu einer neuen Route (fügt sie dem Stack hinzu).
- `router.replace('/path')`: Ersetzt die aktuelle Route (kein Zurück-Button möglich).
- `router.back()`: Geht einen Schritt im Navigationsverlauf zurück.
- `router.setParams({ ... })`: Aktualisiert die Query-Parameter der aktuellen Seite.

---

### 4.4 Warum wir beides nutzen:

Während `useRouter` der Standard für komplexe Logik innerhalb von Screens ist, nutzen wir den direkten `router` Import in Listenelementen wie `CoffeeGridItem`, um den Code schlank zu halten und Performance-Probleme durch unnötige Hook-Initialisierungen zu vermeiden..

### Tipp für den Header:

Für das **Logo** und das **Profilbild** oben rechts kannst du diese URLs nehmen:

- **Profilbild:** `[https://randomuser.me/api/portraits/women/44.jpg](https://randomuser.me/api/portraits/women/44.jpg)`
- **Logo-Icon:** Nutze ein `Ionicons` mit dem Namen `"cafe-outline"` oder ein kleines transparentes Kaffee-PNG.

## 4. Zugriff auf Mobil-Sensoren

[Wie man de Setup installieren kann](./docs/management_permission.md)

## ✅ Heute zu erledigen (Checkliste)

1. [ ] **Datenstruktur:** `menuData.ts` mit den oben genannten Bild-URLs füllen.
2. [ ] **Dynamic Pages:** `app/details/[id].tsx` erstellen und Styling der Detailseite finalisieren.
3. [ ] **Badge-Logik:** `tabBarBadge` im Tab-Layout mit dem Context-State verknüpfen.
4. [ ] **Grid-UI:** `CoffeeGridItem.tsx` so stylen, dass es exakt dem Screenshot entspricht (Card-Design).
5. [ ] **Search-Logic:** Filter-Funktion implementieren, die das `menuData`-Array basierend auf der Suche reduziert.

---

## Links

- [React Navigation](https://reactnavigation.org/)
- [React Native Tutorial - 10 - Bild](https://www.youtube.com/watch?v=HmNfChkhPEg&list=PLC3y8-rFHvwhiQJD1di4eRVN30WWCXkg1&index=10)
- [React Native Tutorial - 13 - Pressable](https://www.youtube.com/watch?v=a-O0mtim9LY&list=PLC3y8-rFHvwhiQJD1di4eRVN30WWCXkg1&index=13)
- [Expo Router Tutorial – 4 – Dynamische Routen](https://www.youtube.com/watch?v=fOWjYOCopbc&list=PLC3y8-rFHvwhiQJD1di4eRVN30WWCXkg1&index=86)
- [Expo Router Tutorial - 11 - Tab-Navigation](https://www.youtube.com/watch?v=DBfwBUKBnIc&list=PLC3y8-rFHvwhiQJD1di4eRVN30WWCXkg1&index=93)
- [React Native Tutorial Nr. 1 – Einführung](https://www.youtube.com/watch?v=ur6I5m2nTvk&list=PL4cUxeGkcC9ixPU-QkScoRBVxtPPzVjrQ&index=1)
- [React Native for Dummies 2026 – Full Beginner Crash Course](https://www.youtube.com/watch?v=BUXnASp_WyQ)
