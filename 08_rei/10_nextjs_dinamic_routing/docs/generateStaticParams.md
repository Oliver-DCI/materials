
## 1. Was ist `generateStaticParams`? 

Stell dir vor, du führst ein Restaurant.

- **Ohne `generateStaticParams` (Dynamisch):** Ein Gast kommt, bestellt (die URL wird aufgerufen), und der Koch fängt erst jetzt an zu schnippeln und zu kochen (Datenbank abfragen, HTML rendern). Das dauert.
- **Mit `generateStaticParams` (Statisch):** Du weißt, welche Gerichte am beliebtesten sind. Du kochst sie bereits am Vormittag fertig (während des **Build-Vorgangs**). Wenn der Gast kommt, nimmst du das fertige Gericht nur noch aus dem Regal. **Es ist sofort da.**

---

## 2. Vorteile & Nachteile

| Vorteil | Beschreibung |
| --- | --- |
| **Maximaler Speed** | Da das HTML fertig auf dem Server (oder im CDN) liegt, entfällt die Rechenzeit für den Datenbank-Request beim Nutzer. |
| **SEO-Boost** | Suchmaschinen-Crawler erhalten sofort das komplette HTML, ohne auf JavaScript oder APIs warten zu müssen. |
| **Stabilität** | Selbst wenn deine Datenbank kurzzeitig offline ist, funktionieren die bereits generierten statischen Seiten weiterhin. |

| Nachteil | Beschreibung |
| --- | --- |
| **Build-Dauer** | Wenn du 10.000 Seiten vorab generierst, dauert der Deployment-Prozess (npm run build) sehr lange. |
| **Veraltete Daten** | Wenn sich ein User-Name in der Datenbank ändert, sieht die statische Seite noch den alten Namen, bis du die Seite neu baust (oder Revalidation nutzt). |

---

## 3. Der große Unterschied: Wann `.find()` und wann `getUserById()`?

Das ist ein entscheidender Punkt in der Logik. Der Unterschied liegt darin, **wo** deine Daten liegen.

### Wann du die Array-Methode `.find()` nutzt:

Du nutzt `.find()`, wenn du **alle Daten bereits in einer lokalen Datei oder Variable geladen hast**.

- **Szenario:** Du hast eine `data/tours.ts` Datei, in der alle Städte und Touren hartcodiert sind.
- **Logik:** "Ich habe die ganze Liste hier im Speicher, ich suche mir nur das passende Stück heraus."

```tsx
// Beispiel in der Page
const currentCity = tours.find(tour => tour.city === city); 

```

### Wann du `getUserById(id)` (API/DB-Request) nutzt:

Du nutzt diese Methode, wenn deine Daten in einer **externen Datenbank oder API** liegen.

- **Szenario:** Du nutzt `JSONPlaceholder` oder eine echte SQL-Datenbank.
- **Logik:** "Ich weiß nicht, was in der Datenbank steht. Ich schicke eine gezielte Anfrage: 'Gib mir bitte nur den User mit der ID 5'."

> **Wichtig für `generateStaticParams`:** Auch wenn du `generateStaticParams` nutzt, verwendest du in der eigentlichen Seite `getUserById(id)`. Next.js ist aber so intelligent, dass es diesen Request während des Builds einmal ausführt und das Ergebnis im HTML "einfriert".

---

## 4. Die Implementierung im Detail

Hier siehst du, wie die beiden Funktionen zusammenarbeiten:

```tsx
// ### 1. Liste aller IDs holen (für den Türsteher/Next.js)
export async function generateStaticParams() {
  const users = await getUsers(); // Holt alle User

  return users.map((user) => ({
    id: String(user.id), // Registriert jede ID als fertige Seite
  }));
}

// 2. SCHRITT: Den einzelnen User laden (für den Inhalt)
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  // Hier wird NICHT mehr die ganze Liste durchsucht (find), 
  // sondern gezielt dieser eine User angefragt.
  const user = await getUserById(id); 

  if (!user) notFound();

  return <div>{user.name}</div>;
}

```

---

## 5. Zusammenfassung der Regeln

1. **Dateiname:** Dein Ordner muss `[id]` heißen, damit der Rückgabewert `{ id: ... }` in `generateStaticParams` funktioniert.
2. **Datentyp:** IDs in der URL sind **immer Strings**. Wenn deine DB-ID eine Nummer ist, nutze `String(id)`.
3. **On-Demand:** Wenn du nicht alle User vorab generieren willst (z.B. nur die Top 10), nutzt du `.slice(0, 10)` in `generateStaticParams`. Next.js generiert die restlichen User dann automatisch, sobald sie das erste Mal aufgerufen werden.

**Kurz-Erklärung in einer Zeile:**

> "Während `generateStaticParams` die 'Landkarte' aller verfügbaren Seiten erstellt, sorgt `getUserById` dafür, dass jede dieser Seiten mit dem exakten, individuellen Inhalt gefüllt wird."

Möchtest du als Nächstes wissen, wie du mit `revalidate` dafür sorgst, dass deine statischen Seiten sich automatisch aktualisieren, wenn sich die Daten in der Datenbank ändern?---

<div align="center">
  <a href="../README.md">⬅️ Go home 🏠</a>
</div>

---
