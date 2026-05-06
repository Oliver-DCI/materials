# Setup und Expo
## Setup-Anleitung (Installation von Grund auf)

### 1. **Setup: React Native mit TypeScript & npm**

Folge diesen Schritten, um deine Entwicklungsumgebung einzurichten.

**1. Voraussetzungen prüfen**
Stelle sicher, dass **Node.js (Version 22 oder höher)** installiert ist.

```bash
node -v
```

**2. Ein neues Projekt initialisieren**
Wir nutzen das empfohlene Expo-Template. Ersetze `myApp` durch deinen Wunschnamen.

```bash
# Empfohle Installation
npx create-expo-app@latest myApp

# Erstellt ein neues Projekt mit TypeScript-Konfiguration
npx create-expo-app@latest myApp --template blank-typescript
```

**3. In das Projektverzeichnis wechseln**

```bash
cd myApp
```

**4. Abhängigkeiten installieren**
Auch wenn `create-expo-app` dies meist automatisch tut, sicherheitshalber:

```bash
npm install
```

**5. Entwicklungsserver starten**

```bash
npm start
## Auch
npx expo start

```

**6. Verbindung mit dem Handy (Expo Go)**

1. Lade **Expo Go** auf dein Smartphone.
2. PC und Handy müssen im **selben WLAN** angemeldet sein.
3. Scanne den QR-Code im Terminal.
4. Bei Änderungen am Code in VS Code lädt die App auf dem Handy automatisch neu.

**7. (Optional) Für Web-Entwicklung**
Falls du die App auch im Browser testen möchtest:

```bash
npx expo install react-dom react-native-web @expo/metro-runtime
```

Danach kannst du im Terminal `w` drücken, um die Web-Ansicht zu starten.

### 2. 💡 Mini-Beispiel

```tsx
// ## app/index.tsx
import { StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Hello DCI!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
```

### 3. Erweiterungen installieren

**ES7+ React/Redux/React-Native snippets(_Autor:_ dsznajder):** Dies ist die wichtigste Erweiterung für deine Produktivität. Sie ermöglicht es dir, mit kurzen Kürzeln (z. B. rnfs für ein React Native Functional Component mit Styles) ein ganzes Grundgerüst zu erstellen, ohne alles tippen zu müssen.

Wenn du diese Erweiterung installiert hast, musst du nicht mehr mühsam das ganze Grundgerüst einer Datei tippen. Du gibst einfach ein kurzes Kürzel ein und drückst Enter:

- **`rnfe` + _Enter_:** Erstellt dir sofort eine fertige React Native Functional Export Komponente.

- **`rnfs` + _Enter_:** Erstellt eine Komponente inklusive Stylesheet am Ende.
