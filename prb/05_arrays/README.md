# Array

Ein Javascript Array ist eine Datenstruktur, die mehrere Werte unter einem gemeinsamen Namen speichert. Diese müssen in JavaScript nicht vom gleichen Typ sein. Die Reihenfolge der hinterlegten Daten wird durch deren Position im Array bestimmt. Auf die einzelnen Werte können wir mit dem Index zugegreifen. Arrays, sind listenähnliche Objekte sind.

**Was ist ein Array?**

Ein Array ist wie eine Liste von Dingen. Du kannst eine Liste mit deinen Lieblingsfrüchten, den Namen deiner Freunde oder Zahlen erstellen. Jedes Element in der Liste hat einen `Index`, der bei `0` beginnt.

:heavy_exclamation_mark::heavy_exclamation_mark::heavy_exclamation_mark:

```js
let zahlen = [1, 2, 3];
let namen: [
  "Sandra",
  "David",
  "Oliver",
  "Stine",
  "Velina",
  "Isabelle",
  "Virginia"
];
const data = [
  { name: "Karl", age: 12, email: "test@test.de" },
  { name: "Karl", age: 12, email: "test@test.de" },
];
```

## length (Eigenschaft) vs index

<img src="../../assets/array-index.png" alt="length-vs-index">

---

### Zugriff auf ein Element im Array (mit Index)

```js
const fruits = ["Apple", "Banana"];

const first = fruits[0]; // Apple

const last = fruits[fruits.length - 1]; // Banana

const velina = namen[] // velina
```

## Array Methoden

**_Hier eine Übersicht wichtiger Array- und Methoden:_**

| Methode      | Beschreibung                                                                                   |
| ------------ | ---------------------------------------------------------------------------------------------- |
| `push()`     | Fügt ein oder mehrere Elemente **am Ende** des Arrays hinzu.                                   |
| `pop()`      | Entfernt das **letzte Element** aus dem Array.                                                 |
| `unshift()`  | Fügt ein oder mehrere Elemente **am Anfang** des Arrays hinzu.                                 |
| `shift()`    | Entfernt das **erste Element** aus dem Array.                                                  |
| `join()`     | Verbindet alle Elemente eines Arrays zu einem **String**.                                      |
| `split()`    | _(String-Methode)_ Teilt einen String bei einem Trennzeichen in ein **Array** von Teilstrings. |
| `concat()`   | Verbindet zwei oder mehr Arrays zu einem neuen Array.                                          |
| `indexOf()`  | Gibt den **ersten Index** zurück, an dem ein Element im Array vorkommt.                        |
| `at()`       | Greift auf ein Element im Array zu (unterstützt **negative Indizes** für Zugriff von hinten).  |
| `includes()` | Prüft, ob ein Array ein bestimmtes Element enthält (**true/false**).                           |

<img src="../../assets/array-cheatsheet.jpg" alt="array-cheatsheet" width="100%">

---

### slice vs splice

`slice()` kopiert einen Teil des Arrays und returns den kopierten Teil als ein neues Array. Das Orginal Array wird nicht verändert.

`array.slice(from, until)` :heavy_exclamation_mark: das letzte Element (until) wird jedoch nicht inkludiert.

```javascript
let array = [1, 2, 3, "Hello World", 4, 12, true];
let newArray = array.slice(1, 3);

newArray > [2, 3];
array > [1, 2, 3, "Hello World", 4, 12, true];
```

### `splice()` hinzufügt oder löscht Elemente eines Orginalarray. Wir ändern das Array.

`array.splice(index, number of elements)` von welchem index, wieviele Elemente?;

```javascript
let array = [1, 2, 3, "Hello World", 4, 12, true]
array.splice(2, 1);
> [1, 2, "Hello World", 4, 12, true]
3 wird entfernt so “hello world” ist nun index 2
```

---

**mehr Lesematerial**

:point_right:[confusion-around-the-slice-splice-split-methods-in-javascript (engl.)](https://www.freecodecamp.org/news/lets-clear-up-the-confusion-around-the-slice-splice-split-methods-in-javascript-8ba3266c29ae/)\
:point_right:[w3schools javascript array methods](https://www.w3schools.com/js/js_array_methods.asp)

**Array explorer - Tool zum finden der richtigen Methode**

:point_right::fire:[array explorer](https://arrayexplorer.netlify.app/)

**Youtube Videos**

:point_right:[Array Functions: map() and fill() -
The Coding Train
](https://www.youtube.com/watch?v=EnYlhbpzhU4&list=PLRqwX-V7Uu6YgpA3Oht-7B4NBQwFVe3pr&index=7)
