# 📝 Objekte in JavaScript & Umgebungsvariablen

<img src ="./assets/object-01.png" width ="400">

## Lernziele

Am Ende dieser Einheit solltest du:

- Wissen, was **Objekte** in JavaScript sind
- Objekte erstellen, ändern und Eigenschaften löschen können
- **Methoden** in Objekten definieren und aufrufen können
- Verstehen, was **Umgebungsvariablen** sind und warum sie wichtig sind
- Mit `process.env` in Node.js arbeiten und eigene Variablen setzen

---

## 1. Einführung: Was sind Objekte?

Objekte sind eine der wichtigsten Datenstrukturen in JavaScript.
Sie speichern Daten in **Schlüssel-Wert-Paaren**.

<img src ="./assets/object-02.png" width ="400">

### Beispiel: Einfaches Objekt

```js
const person = {
  name: "Marvin",
  age: 33,
  hobbies: ["reading", "cooking"],
};
```

### Zugriff auf Eigenschaften

- **.-Notation:**, wenn man den Schlüssel direkt kennt `(person.name)`

- **_[]-Notation:_**, wenn der Schlüssel eine Variable oder Sonderzeichen enthält `(person["first-name"]` oder `person[key]`)

```js
console.log(person.name); // Marvin
console.log(person["age"]); // 33
```

### Eigenschaften hinzufügen & löschen

```js
person.city = "Hamburg"; // hinzufügen
delete person.age; //  löschen
console.log(person);
```

### Methoden in Objekten

Objekte können nicht nur Daten, sondern auch **Funktionen** enthalten.

```js
const person = {
  name: "Maria",
  };
person.greet: function () {
    console.log("Hallo, ich heiße " + this.name);
  },

person.greet(); // Hallo, ich heiße Maria
```

### Vergleich: Arrays vs Objekte

- **Array** = Sammlung geordneter Werte
- **Objekt** = Sammlung benannter Werte

```js
const arrayOffruits = ["Apfel", "Banane", "Kiwi"];
const fruits = { erste: "Apfel", zweite: "Banane", dritte: "Kiwi" };
```

## 2. Umgebungsvariablen

Jeder Computer hat **Umgebungsvariablen**.

**Beispiele**

- `USER` → aktueller Benutzer
- `HOME` → Benutzerordner
- `PATH` → Suchpfade für Programme

**_Sieh dir alle Umgebungsvariablen an, die deinem Node-Prozess zur Verfügung stehen._**

```js
console.log(process); //
console.log(process.env); // alle Umgebungsvariablen anzeigen
```

### Node.js Umgebungsvariable

**Argumente auslesen**

```js
console.log(process.env.USER);
console.log(process.env.HOME);
```

---

### Eigene Umgebungsvariablen setzen

```bash
export NAME= Gustav node index.js # Mac/Linux
$env:NAME= Gustav node index.js # windows

```

### Zugriff in Node.js

```js
console.log(process.env.NAME);
```

### Warum Umgebungsvariablen so wichtig

1. **Sicherheit** – API-Keys nicht im Code speichern
2. **Flexibilität** – Unterschiedliche Konfiguration für DEV / TEST / PROD
3. **Wiederverwendbarkeit** – Ein Code, verschiedene Umgebungen

**Beispiel: Webserver-Port**

```js
const port = process.env.PORT || 3000;
console.log("Server läuft auf Port " + port);
```

### Node.js Befehlszeilenargumente `process.argv`

**`process.argv`** ist ein Array in Node.js, das die Befehlszeilenargumente enthält, mit denen der aktuelle Prozess gestartet wurde.

**_Das array hat immer mindestens zwei Einträge:_**

- **`process.argv[0]`**: Dies ist der vollständige Pfad zum node-Executable.

- **`process.argv[1]`**: Dies ist der vollständige Pfad zu deinem Skript(JavaScript), das gerade ausgeführt wird.

- **`process.argv[2]`** und folgende: Das sind die eigentlichen Argumente, die du im Terminal übergeben hast.

---

## Referenzen

- [JavaScript Tutorial – Objects](https://www.javascripttutorial.net/javascript-objects/)

- [Understanding Objects – DigitalOcean](https://www.digitalocean.com/community/tutorials/understanding-objects-in-javascript/)
- [JavaScript.info – Object Copy](https://javascript.info/object-copy)

## Videos

- [Process Argv in Nodejs Javascript](https://www.youtube.com/watch?v=uh8uQSPL9Gs)

## Aufgabe

- [250916-objects-process-env-argv](https://classroom.github.com/a/GFDon7Ju)
