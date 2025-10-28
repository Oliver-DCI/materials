/*
 * --------------------------
 * ## Kombi Aufgaben
 * ------------------------
 */
//## Importiren die Daten aus unserer db-Ordner
import data from "./db/booklist.json" with {type: "json"}

const booklist = data.booksList

console.log(booklist); // [  { title: 'The Silent Spring',     author: 'Rachel Carson',...
   

/*
 * -------------------------
 *  ## Aufgaben zu `map()`
 * -------------------------
 */

// ## 1. Titel-Liste**
// ## Erstelle eine Liste, die nur die **Titel** aller Bücher enthält.

const bookTitles  = booklist.map(book => book.title);
console.log("bookTitles:", bookTitles);

// ## 2. Preis-Liste
// ## Erstelle eine Liste, die nur die Preise aller Bücher enthält.

const bookPrices = booklist.map(book => book.price);
console.log("bookPrices:", bookPrices);

/*
 * -------------------------
 *  ## Aufgaben zu `filter()
 * -------------------------
 */

// ## 1.. Fantasy-Bücher
// ## Finde alle Bücher, deren Genre "Fantasy" ist.
const bookFantasy = booklist.filter(book => book.genre === "Fantasy"); 
console.log("bookFantasy:", bookFantasy);

// ## 2. Günstige Romane
// ## Finde alle Romane (`"genre": "Roman"`), die weniger als 150 kosten.

const bookRomane = booklist.filter(book => book.genre === "Roman" && book.price < 150)
console.log("bookRomane:", bookRomane);

/*
 * -------------------------
 *  ## Kombinierte Aufgaben (`filter()` + `map()`)
 *  ## Hier kombinierst du das Auswählen und das Transformieren
 * -------------------------
 */

// ## 1. Titel der Science-Bücher
// ## Finde zuerst alle Bücher des Genres **"Science"** und erstelle dann eine Liste ihrer **Titel**.

const bookScience = booklist.filter(book => book.genre === "Science")
.map(book => book.title)

console.log("bookScience:", bookScience);

// ## 2. Preise der Dramen
// ## Finde alle Bücher des Genres "Drama" und erstelle dann eine Liste ihrer **Preise**.
const bookDramen = booklist.filter((book)=> book.genre === "Drama"). 
map((book,  index  )=> `${index + 1}. ${book.price}`);

console.log("bookDramen:", bookDramen);
