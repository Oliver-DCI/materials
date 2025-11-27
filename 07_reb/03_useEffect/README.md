# useEffect Hook

**Lernziele**

- Komponentenlebenszyklus
- useEffect
- Wasnn kann man useEffect verwenden
- useEffect: Die Hook-Abhängigkeiten verstehen
- Den useEffect Hakenreinigungsprozess verstehen

## Komponentenlebenszyklus

Der Lebenszyklus einer Komponente beschreibt die Abfolge von Phasen, die eine Komponente von ihrer Erstellung bis zu ihrer Zerstörung durchläuft. Der Lebenszyklus einer Komponente lässt sich in drei Hauptphasen unterteilen:

- **Einbindung**(DidMount) : Die Komponente wird erstellt und in das DOM eingefügt.
- **Aktualisierung**(DidUpadte) : Die Komponente wird aktualisiert, wenn sich der Zustand oder die Eigenschaften ändern.
- **Unmounting**(WillUnmount): Die Komponente wird aus dem DOM entfernt.

### 1. Komponenten-Mounting (Beim ersten Rendern der Komponente):

Beim ersten Rendern (Mounting) einer Komponente kann der useEffect-Hook mit einem leeren Abhängigkeitsarray [] verwendet werden. Dadurch wird sichergestellt, dass der Effekt nur einmal ausgeführt wird, ähnlich wie componentDidMount bei Klassenkomponenten.

**Beispiel:**

```tsx
import React, { useEffect } from "react";

const MountingExample = () => {
  useEffect(() => {
    console.log("Component has mounted");
  }, []); // Empty dependency array → Runs only on mount

  return <div>Component Mounted</div>;
};

export default MountingExample;
```

### 2. Komponentenaktualisierung (bei Zustands- oder Eigenschaftsänderungen):

Um Seiteneffekte bei Zustands- oder Eigenschaftsänderungen auszuführen, übergeben wir Abhängigkeiten im useEffect-Abhängigkeitsarray. Dies ist vergleichbar mit componentDidUpdate.

**Beispiel:**

```tsx
import React, { useState, useEffect } from "react";

const UpdatingExample = () => {
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    console.log(`Count changed: ${count}`);
  }, [count]); // Runs every time `count` changes

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
};

export default UpdatingExample;
```

- useEffect wird immer dann ausgeführt, wenn sich der Zählerstand ändert und wenn die Komponente zum ersten Mal gerendert wird.
- Entspricht componentDidUpdate in Klassenkomponenten.
- Sie können bei Bedarf mehrere Abhängigkeiten [count, anotherState] hinzufügen.

### 3. Komponentenauslagerung (Wenn die Komponente aus dem DOM entfernt wird)

Wenn eine Komponente aus dem DOM entfernt wird, können wir Aufräumarbeiten durchführen, wie z. B. das Löschen von Intervallen, das Abbrechen von Netzwerkanfragen oder das Abmelden von Ereignissen.

**Beispiel:**

```tsx
import React, { useState, useEffect } from "react";

const UnmountingExample: React.FC = () => {
  const [show, setShow] = useState<boolean>(true);

  return (
    <div>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide Component" : "Show Component"}
      </button>
      {show && <ChildComponent />}
    </div>
  );
};

const ChildComponent = () => {
  useEffect(() => {
    console.log("ChildComponent Mounted");

    return () => {
      console.log("ChildComponent Unmounted");
    };
  }, []);

  return <div>Child Component</div>;
};

export default UnmountingExample;
```

**Zusammengefasst**

- useEffect kümmert sich um Ereignisse, die nicht direkt etwas mit dem Rendern zu tun haben.
  - Daten laden
  - Aktualisierungen überwachen
  - Events registrieren
  - Ressourcen aufräumen

1.  UseEffect wird verwendet, beim Laden der Komponenten.

**Beispiel:** Daten laden

```tsx
useEffect(() => {
  fetchData();
}, []);
```

2.  UseEffect wird verwendet, beim Aktualisieren der Komponenten.

**Beispiel:** Reaktion auf Änderungen von Props oder State

```tsx
useEffect(() => {
  console.log("Value changed", value);
}, [value]);
```

3. useEffect wird beim Unmounten (Cleanup) verwendet

**Beispiel:**

```tsx
useEffect(() => {
  const timer = setInterval(() => console.log("tik tak"), 1000);

  return () => clearInterval(timer);
}, []);
```

- [Florians Unterricht](https://github.com/dci-fw-tz-025-d01/07_REB/tree/main/07-reb-reb-03)
