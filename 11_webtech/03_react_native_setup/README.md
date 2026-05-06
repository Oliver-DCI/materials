# 📱 Mobile App Development mit React Native und Expo

## Lernziele

In diesem Modul lernst du:

- Die Kernkonzepte von **React Native** kennen.
- Den grundlegenden Unterschied zwischen **Web- (React)** und **App-Entwicklung**.
- Den Umgang mit dem modernen **Expo Router** (File-based Routing).
- Warum Cross-Plattform-Entwicklung der Industriestandard ist.

---

## 💡 Was ist React Native & Expo?

React Native ist ein Framework von Meta zur Erstellung **nativer** Mobile-Apps für iOS und Android mit einer gemeinsamen Codebasis.

- **Native UI:** Im Gegensatz zu hybriden Apps (wie Ionic) rendert React Native echte native Steuerelemente (keine Webansicht).
- **Performance:** Nutzt die moderne Architektur (**Fabric & TurboModules**) für flüssige 60 FPS Animationen.
- **Effizienz:** "Learn once, write anywhere" – Ein Skillset für Web und Mobile.

**Expo** ist das Ökosystem drumherum, das den Entwicklungsprozess massiv vereinfacht (ähnlich wie eine "Super-Library").

---

## Kernkonzepte

- **Native Komponenten:** Anstatt HTML-Elemente (`div`, `span`) nutzt man native Bausteine (`View`, `Text`), die direkt in die UI-Elemente des jeweiligen Betriebssystems übersetzt werden.
- **Cross-Platform:** Ein Code-Repository für zwei Plattformen.
- **Fast Refresh:** Änderungen am Code sind sofort auf dem Handy sichtbar, ohne die App neu zu kompilieren.

### Vergleich: React (Web) vs. React Native (Mobile)

| Feature        | React (Web)                 | React Native (Mobile)                        |
| :------------- | :-------------------------- | :------------------------------------------- |
| **Plattform**  | Browser (Chrome, Safari) 🌐 | iOS & Android 📱                             |
| **Bausteine**  | HTML (`div`, `span`, `h1`)  | Native Komponenten (`View`, `Text`, `Image`) |
| **Styling**    | CSS / SCSS                  | `StyleSheet` API (Flexbox-basiert)           |
| **Navigation** | URL-basiert (react-router)  | Stack/Tabs (Expo Router)                     |
| **Rendering**  | Virtual DOM                 | Native APIs                                  |

---

## Die wichtigsten Komponenten

In React Native bauen wir die UI wie ein Puzzle aus diesen Grundbausteinen zusammen:

| Komponente               | Web-Äquivalent     | Beschreibung                                                                   |
| :----------------------- | :----------------- | :----------------------------------------------------------------------------- |
| **`<View>`**             | `<div>`            | Der Basis-Container für das Layout (Nutzt Flexbox).                            |
| **`<Text>`**             | `<span>` / `<p>`   | Jede Textausgabe **muss** in diesem Tag stehen.                                |
| **`<Image>`**            | `<img>`            | Zum Anzeigen von lokalen oder Web-Bildern.                                     |
| **`<TouchableOpacity>`** | `<button>`         | Ein Bereich, der auf Berührung reagiert (wird beim Tippen leicht transparent). |
| **`<ScrollView>`**       | `overflow: scroll` | Ein Container, der das Scrollen ermöglicht, wenn der Inhalt zu lang ist.       |

## Projektstruktur & "Wo ist mein Code?"

```bash
TaskFlow/
├── app/                    # File-based routes
│   ├── (tabs)/             # Tab layout group
│   │   ├── _layout.tsx     # Tab navigator config
│   │   ├── index.tsx       # Home tab
│   │   └── explore.tsx     # Explore tab
│   ├── _layout.tsx         # Root layout
│   └── +not-found.tsx      # 404 page
├── assets/                 # Images, fonts
├── components/             # Reusable components
├── constants/              # Theme, config
└── package.json

```

Moderne Expo-Projekte (ab 2025/26) nutzen den **Expo Router**. Es gibt keine zentrale `App.tsx` mehr im Hauptverzeichnis. Der Fokus liegt auf dem Ordner `/app`.

### Der `/app` Ordner (File-based Routing)

Ähnlich wie bei Next.js bestimmt die Dateistruktur deine App-Seiten:

1. **`app/index.tsx`**: Das ist der Einstiegspunkt deiner App (Home Screen).
2. **`app/(tabs)/`**: Ordner in Klammern sind "Route Groups". Sie tauchen nicht in der URL/Pfad auf, organisieren aber z.B. die untere Navigationsleiste.
3. **`app/_layout.tsx`**: Hier wird das Grundgerüst (z.B. Navigation-Header oder Themes) definiert, das für alle Unterseiten gilt.

### Navigation & Tabs (Expo Router)

Expo nutzt den **Expo Router**, der wie eine Webseite funktioniert ("File-based Routing"). Ordner und Dateien bestimmen deine App-Struktur.

### Tab-Navigation:

Möchtest du eine Leiste am unteren Bildschirmrand (Tabs), nutzt du einen speziellen Ordner (meist `(tabs)`).

- **`app/(tabs)/_layout.tsx`**: Definiert das Design der Tab-Bar.
- **`app/(tabs)/index.tsx`**: Der erste Tab (Home).
- **`app/(tabs)/settings.tsx`**: Der zweite Tab (Einstellungen).

---

### Warum Styling mit `StyleSheet`?

In React Native gibt es kein CSS im klassischen Sinne (keine `.css` Dateien). Stattdessen nutzen wir das **`StyleSheet`**-Objekt.

#### Die Gründe für dieses Design:

1.  **Keine Kaskadierung:** Im Web "erben" Elemente oft ungewollt Styles von Eltern-Elementen. Das führt bei großen Apps oft zu Fehlern. In React Native sind Styles explizit und lokal.
2.  **Performance:** `StyleSheet.create` sendet die Styles nur einmal über die "Bridge" an die native Seite, anstatt sie bei jedem Rendering neu zu berechnen.
3.  **Typsicherheit:** VS Code kann dir Vorschläge machen und dich warnen, wenn du einen Style-Namen falsch schreibst.
4.  **Flexbox-Standard:** In React Native ist Flexbox der Standard, aber mit einem Unterschied: Die Richtung ist standardmäßig **`column`** (untereinander), nicht `row` wie im Web.

## So arbeitest du im Projekt:

- **UI bauen:** Nutze Komponenten aus `react-native`. Achtung: Text muss zwingend innerhalb einer `<Text>`-Komponente stehen!
- **Styling:** Styles werden direkt in der Datei via `StyleSheet.create({})` definiert.
- **Vorschau:** Starte den Server mit `npm start` und nutze die **Expo Go** App auf deinem Smartphone (QR-Code scannen), um Code-Änderungen in Echtzeit (Fast Refresh) zu sehen.

---

## Warum React Native 2026?

- **TypeScript First:** Volle Typensicherheit ist mittlerweile Standard.
- **Stabile Architektur:** Die "New Architecture" ist nun produktionsreif und performanter als je zuvor.
- **Expo Ecosystem:** Tools für Kamera, Sensoren und Speicher sind ohne native Konfiguration (Auto-linking) sofort einsatzbereit.

## Setup

- [Setup](./docs/setup.md)

## Zusammenfassung

- React Native ist ein Framework zum Erstellen von mobilen (und Web-)Apps
- Es verwendet die Kernlogik von React, aber spezielle Komponenten
- Die Komponenten rendern entweder in Android-, iOS- oder Web-Benutzeroberflächenelemente
- Expo ist ein Toolkit, das die Verwendung von React Native erleichtert
- Expo bietet eine Reihe von Modulen und Werkzeugen
- Wir haben Android Studio eingerichtet und damit einen Android-Emulator verwendet

## Ressourcen & Dokumentation

- **Offizieller Einstieg:** [React Native Docs](https://reactnative.dev/)
- **Framework-Standard:** [Expo Documentation](https://docs.expo.dev/) (Empfohlen für diesen Kurs)
- **Routing:** [Expo Router Guide](https://docs.expo.dev/router/introduction/)

---

### Weitere Links

- [Build a Cross-Platform Mobile App with Expo, React Native, and TypeScript in 2026](https://noqta.tn/en/tutorials/expo-react-native-mobile-app-typescript-2026)
- [Expo Complete Guide | React Native Development Made Easy](https://pkglog.com/en/blog/expo-complete-guide-en/)
- [React Native Full Course 2026 | Build a Mobile App Using Expo](https://www.youtube.com/watch?v=RdJhqaOIWn0)
- [Video - React Native Tutorial für Anfänger꞉ Lerne React Native in 90 Minuten](https://www.youtube.com/watch?v=jYoyv4-AEPw)
