# Backend Server

## 🎯 Lernziele

- **SetUp und Tools** Backend- Entwicklungsumgebung einrichten:
  - Funktionales Projekt mit **Bun**, **Typescrypt** und **Express** installieren.
- **Theoretische Basis**: Server und $HTTP$ vestehen
- **Erstellen** eines minimalen Servers, Express-Anwendung starten
- **$GET$** Implementieren
- **$URL$-Params** nutzen, $GET$ mit $ID$ implementieren
- **Fehlerbehandlung** **Status**: `$404 Not found$` und `$400 Bad Request$`

## 1\. Einführung

**Beispiel 1:** am Beispiel eines Restaurants

Angenommen, Du sitzst in einem Restaurant und möchtest etwas bestellen. Der Kellner nimmt deine Bestellung auf, bringt sie in die Küche und liefert dir später sie an deinen Tisch. In diesem Beispiel bist du der **Client** (also der Anfragende), die Küche ist die **Datenquelle** (zum Beispiel eine Datenbank), und der Kellner – der zwischen dir und der Küche vermittelt –ist der **Server**.

![Example server](./assets/example-restaurant.png)

---

**Beispiel 2:** am Beispiel eines Endgeräts(Smarphone, Computer, tablet)

Genauso funktioniert es in der digitalen Welt. Wenn wir eine Webseite aufrufen, stellen wir eine **Anfrage** an einen **Server** und dieser verarbeitet unsere Anfrage, holt die nötigen Informationen (z. B. Texte, Bilder, Videos) und sendet er eine **Antwort** wieder zurück an unsere Geräte. Unsere Webbrowser zeigt dann die angeforderten Inhalte an.

---

**Beispiel 3:** am Beispiel eines Links (URL)

`https://www.youtube.com/watch?v=RFCSCTZT&t=356s`

**Beschreibung**

| Bestandteil         | Beispiel             | Beschreibung                                                          |
| ------------------- | -------------------- | --------------------------------------------------------------------- |
| **Protokoll**       | `https`              | Gibt an, wie die Daten übertragen werden (z. B. sicher mit HTTPS).    |
| **Domain-Name**     | `www.youtube.com`    | Die Adresse des Servers (wo die Anfrage hin gesendet wird).           |
| **Pfad (Path)**     | `/watch`             | Der Pfad zur gewünschten Ressource – wird vom Backend verarbeitet.    |
| **Query-Parameter** | `?v=RFCSCTZT&t=356s` | Schlüssel-Wert-Paare, die zusätzliche Infos enthalten (nach dem `?`). |
| **Parameter: `v`**  | `v=RFCSCTZT`         | Die ID des Videos – meist eine eindeutige Kennung für den Inhalt.     |
| **Parameter: `t`**  | `t=356s`             | Startzeitpunkt in Sekunden – wann das Video beginnen soll.            |
| **HTTP-Methode**    | `GET`                | Gibt an, was mit der Ressource geschehen soll (z. B. abrufen = GET).  |

## 2\. Das Server-Konzept

Ein Server ist ein Computer oder ein Programm, das bereitsteht, um Anfragen von anderen End-Geräten (Clients) engegenzunehmen und zu beantworten.

Der Begriff Server bezeichnet je nach Kontext eines von drei Dingen. Es ist wichtig, diese Ebenen zu unterscheiden:

1.  **Hardware-Server (Der physische Computer):**

    - Ein **leistungsstarker Computer**, der darauf ausgelegt ist, **dauerhaft in Betrieb** zu sein.
    - Dieser Computer stellt Rechenleistung, Speicher und Netzwerkverbindungen bereit.
    - _Beispiel:_ Der Computer im Rechenzentrum, auf dem die Software läuft.

2.  **Software-Server (Das Programm/die Anwendung):**

    - Ein **spezielles Programm**, das ständig aktiv ist und darauf wartet, **Anfragen über ein Netzwerk** entgegenzunehmen und zu bearbeiten.
    - _Beispiele:_ Ein **Webserver** (wie Express), ein **Datenbankserver** (wie MySQL) oder ein **Mailserver**.
    - Ein solches Programm besitzt **typischerweise keine grafische Benutzeroberfläche** (GUI), da es für die maschinelle Kommunikation konzipiert ist.

3.  **Dienst/Service (Die Funktion):**
    - Die **spezifische Funktion** oder Dienstleistung, die von der Server-Software erfüllt wird (z.B. "Webseite ausliefern(**_Webserver_**)", "E-Mail senden (**_E-mail-Server_**)", "Datenbank-Abfrage beantworten(**_Datenbankserver_**)").

### 2\.1 🎯 Unser Fokus: Die HTTP-Server-Software

In diesem Kurs konzentrieren wir uns auf die **HTTP-Server-Software** (Ebene 2), die die Basis für Webanwendungen und APIs bildet. Express ist ein solches Programm.

---

**Das Wichtigste: Der Reaktivitäts-Grundsatz**

Der zentrale und wichtigste Grundsatz des Server-Client-Modells lautet:

> **Ein Server arbeitet niemals für sich allein, sondern reagiert immer auf eine Anforderung von außen.**

Ein Server ist wie ein stets dienstbereiter Mitarbeiter:

- **Ohne Anfragen** vom Client (z.B. Ihrem Browser) bleibt er **untätig** (wartend und bereit).
- Er wird nur dann **aktiv**, wenn er eine **eingehende Anfrage** (Request) empfängt. Er verarbeitet diese und schickt eine **Antwort** (Response) zurück.

Diese **reaktive Natur** ist der Schlüssel zum Verständnis der gesamten Backend-Entwicklung.

### 2\.2 Arbeitsweise eines Servers

Die arbeitsweise eines Servers lässt sich in drei Schritten zusammenfassen:

- **Empfangen:** Der Server empfängt eine Anfrage (**_im Restaurant_**)

  - Der Browser sendet eine Anfrage an den Server **_(Request_**)
  - Der Gast gibt seine Bestellung auf (**_Response_**)

- **Verarbeiten:** Der Server prüft, was genau angefordert wurde, holt die nötigen Daten (Datenbank, Küche) und
  bereitet sie auf.

  - Beim Einlogen wird sie BenutzerDaten geprüft
  - Der Koch nimmt die Bestellung engegent, holt die Zutaten und bereitet sie auf.

- **Antwort** Der Server schickt die angeforderten Informationen an den Client zurück.
  - Der Server sendet die angefordenten Daten/Antwort an den Benutzer.
  - Der Gast bekommt genau seine Bestellung

---

**Portnummer**
Ein Computer kann viele Programme und Dienste gleichzeitig ausführen und damit eine Anfrage genau beim richtigen Dienst ankommt, braucht der Computer eine **Portnummer**.

**Portnummer sorg dafür, dass die Daten beim richtigen "Ziel" im Server ankommen**

- Postbote

Die **Portnummer** ist wie eine Tür, woran der Client erkannt wird.

- Ein Server braucht ein **Port**, dies können wir zwischen: (`3000 und 5000`) wählen,

### 2\.3 HTTP-Anatomie(Methoden)

Damit ein Client (z. B. ein Webbrowser) mit einem Server sinnvoll kommunizieren kann, braucht es Standardmethoden, die genau beschreiben, was getan werden soll.

**Beschreibung der HTTP-Methoden**

| Methode  | Bedeutung                | Beschreibung                                                       |
| -------- | ------------------------ | ------------------------------------------------------------------ |
| **GET**  | Ressource anfordern      | Fordert Daten vom Server an (z. B. ein Video anzeigen).            |
| **POST** | Neue Ressource erstellen | Sendet neue Daten an den Server (z. B. ein neues Video hochladen). |

**Grafische Darstellung**

![alt text](./assets/example-server.png)

---

### 2\.3 Minimaler Server mit der GET-Methode

```ts

    import express, {Request, Response} from "express";

    const port = 3000.

    const app = express();


    app.use(express.json());

    app.get('/', (req: Request, res: Response):void => {
      res.status(200).json({message: "Hello World!"})
    })

    app.listen(port, () =>  console.log(`Server started at http://localhost:${port}`)
    })

```

### 2\.3\.1 GET-Metode:(`/products/:id`): `req.params.id`

Um ein bestimtes Produkt in unserer Datenabank zu finden, brauchen wir eine eindeutige bzw. spezifische `Identifikationsnummern 🆔`. Diese nennt am **Params**, um sie wird in der **URL** definiert und
dann im Code abgerufen.

**Params** sind wie die eindeutige **ID** oder **Seriennummer** einer **Ressource**. Sie stecken direkt im **URL-Pfad**, um dem Server mitzuteilen, welche spezifische Entität wir suchen, modifizieren oder löschen wollen.

**Beispiel**

| Rolle              | Beispiel      | Erläuterung                                                          |
| ------------------ | ------------- | -------------------------------------------------------------------- |
| Route (Definition) | /products/:id | Der Doppelpunkt (:) signalisiert Express, dass id eine Variable ist. |
| URL (Aufruf)       | /products/42  | Die Zahl 42 ist der Wert des Params.                                 |
| Express (Abruf)    | req.params.id | Express speichert alle Variablen-Werte im Objekt req.params          |

**Beispiel**

```ts
app.get("/products/:id", (req: Request, res: Response) => {
  const ProductId = req.params.id;

  // ## 2. Ungültige Eingabe prüfen (z.B. wenn jemand /products/abc eingibt)

  // ## 3. Produkt in der Datenquelle suchen

  // ## 4. Wenn das Produkt NICHT gefunden wurde (product ist undefined)

  // ## 5. Erfolg: Produkt gefunden (Status 200 OK)
  return res.status(200).json(product);
});
```

## Zusammenfassung

**Das Backend ist der Server, der einen Anfrage engegennimmt und eine Antwort zurückschickt.**

## Aufgabe
- [251015-be-basic-server-get](https://classroom.github.com/a/o9bj-gh-)
## Links

- [Build an HTTP server using Express and Bun](https://bun.com/guides/ecosystem/express)
- [Front End v. Back End Explained by Waiting Tables At A Restaurant](https://blog.codeanalogies.com/2018/04/07/front-end-v-back-end-explained-by-waiting-tables-at-a-restaurant/)
- [TypeScript Express: Building Robust APIs with Node.js](https://dev.to/wizdomtek/typescript-express-building-robust-apis-with-nodejs-1fln)
