# Zugriff mur Mobile-Camara und Sensoren

## 1. Setup der Entwicklungsumgebung

### Für macOS (Apple Silicon / M1 / M2)

1. **Xcode:** Installiere Xcode aus dem App Store (für den iOS Simulator).
2. **Homebrew:** Nutze `/bin/bash -c "$(curl -fsSL ...)"`.
3. **Tools:** `brew install node watchman`.
4. **Android:** Installiere Android Studio (Wähle "Mac with Apple chip").

### Für Linux (Ubuntu)

1. **Node.js:**

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs watchman

```

2. **Android Studio:** Installiere es via Snap: `sudo snap install android-studio --classic`.
3. **KVM (Hardware-Beschleunigung):** Wichtig für den Emulator:

```bash
sudo apt install qemu-kvm libvirt-daemon-system libvirt-clients bridge-utils
sudo adduser $USER kvm

```

4. **Environment Variables:** Füge `ANDROID_HOME` zu deiner `~/.bashrc` hinzu.

---

## 2. Das Projekt starten (Expo)

Wir nutzen **Expo**, da es den Zugriff auf Hardware-Komponenten massiv vereinfacht.

1. **Projekt erstellen:**

```bash
    npx create-expo-app@latest MySensorApp --template tabs
    cd MySensorApp
```

2.  **Hardware-Module installieren:**

```bash
    npx expo install expo-camera expo-location
```

---

## 3. Zugriff auf Sensoren (Beispiel)

Um die Kamera oder GPS zu nutzen, müsst ihr **Permissions** (Berechtigungen) anfragen. Hier ist ein kurzes Beispiel für den GPS-Zugriff:

```typescript
import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';

export default function App() {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;

      let loc = await Location.getCurrentPositionAsync({});
      setLocation(loc);
    })();
  }, []);

  return (
    <View style="{styles.container}">
      <Text>Breitengrad: {location?.coords.latitude}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});

```

---

## 5. Testen & Debugging

### Auf dem Simulator (Mac/Linux)

- **iOS (nur Mac):** Drücke `i` im Terminal.
- **Android:** Starte den Emulator in Android Studio und drücke `a`.

### Auf dem echten Gerät (Empfohlen!)

Da Simulatoren oft keine echte Kamera oder GPS haben:

1. Lade die **Expo Go** App (App Store / Play Store) auf dein Handy.
2. Starte den Server mit `npx expo start`.
3. Scanne den **QR-Code** mit deiner Kamera (iOS) oder der Expo App (Android).
4. _Hinweis:_ PC und Handy müssen im selben WLAN sein!

---

## Troubleshooting

- **Android Emulator startet nicht?** Prüfe, ob "Virtualization" im BIOS deines PCs aktiviert ist (nur Windows/Linux).
- **403 Forbidden Fehler?** Schließe die Debugger-Konsole oder prüfe, ob ein VPN deine Verbindung zum Handy blockiert.
- **iOS Simulator auf Linux?** Funktioniert leider nicht. Nutzt in diesem Fall bitte ein echtes iPhone mit Expo Go.

---

**Viel Erfolg beim Experimentieren!**
