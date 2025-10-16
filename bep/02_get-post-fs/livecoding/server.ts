import express, { json } from "express";
import type { Request, Response } from "express";
import { loadProduct, saveProduct, type Product } from "./fs/read-write.ts";

let products: Product[] = loadProduct();
//console.log(products);

// ## 1. Express-Objekt instanzieren
const app = express();

// ## 2. Port festlegen
const port: number = 4000;

// ## JSON pars die Daten aus dem Body
// req.body
app.use(express.json());
/* 
app.get("/", (req: Request, res: Response): void =>{

})
*/
let msg: String = "Cool";
//------------------------------------
// ## Logik
// ## Main-GET
app.get("/", (req: Request, res: Response): void => {
  res.status(200).json({ message: " Wir lernen Typescript", msg });
  //res.send("Wir lernen TS");
});

// ## wir brauchen eine Endpoint, um unsere Produckte einzulesen
// ## GET
app.get("/api/products", (req: Request, res: Response): void => {
  res.status(200).json(products);
});

// ## wir möchte nur bestimmtes Produkt einlesen
// ## GET/:ID

app.get("/api/products/:id", (req: Request, res: Response) => {
  const productId = Number(req.params.id);

  // ## 1. Ist eine Numer die Id, di inder URL eingegeben wir
  if (isNaN(productId)) {
    return res.status(400).json({
      message: "Ungültiges ID-Formal, die  ID muss vom Typ Number sein",
    });
  }

  // ## 2.  Falls das Produkt nicht gibt, dann müssen wir das Program beenden und
  // ## dann lassen wir eine Fehlermeldung geben.

  const product: Product | undefined = products.find(
    (item) => item.id === productId
  );
  if (!product) {
    return res.status(404).json({
      message: `Das Produckt mit Id ${productId} wurde nicht gefunden`,
    });
  }
  return res.status(200).json({ message: "successfully", product });
});

// ## Wir möchten ein neues Produkt in unserer Datenbk hinzufügen
//### POST
/* 
"id": 1,
    "name": "Hammer",
    "price": 6.99
*/

let id = products.length + 1;
app.post("/api/products", (req: Request, res: Response) => {
  /* const name = req.body.name;
  const price = req.body.price 
  */
  const { name, price } = req.body;
  // !(name && price) === !name || !price
  if (!name || typeof price !== "number") {
    return res
      .status(400)
      .json({ message: "Name und Preis sind erforderlich" });
  }

  // ## Jetzt können wir unser neues Produkt anlegen
  /* const newProdukt: Product = {
    id: newId,
    name: name,
    price: price,
  }; */

  const newProdukt: Product = {
    id: id++,
    name,
    price,
  };

  // ## Produkt muss zur Liste eingefügt werden
  products.push(newProdukt);

  // ## Neues Produkt zum DB speichern
  saveProduct(products);

  res.status(201).json({ message: "successfully", newProdukt });
});

//----------------------------
//. Play play
//--------------------------------
/*
- Spielen mit dem Server
- Wir sollen eine Numer erraten, die durch den Server erstellt wurde.
- User gibt eine Zahl: 5 und der Server antwortet mit : 1
- Falls der User die Nummer erraten hat, hat er gewonnen, ansonsten hat er verloren
- 
 */

app.post("/play", (req: Request, res: Response) => {
  //const {deinZug} = req.body;
  const spielZug = Number(req.body.spielZug);

  if (isNaN(spielZug) || spielZug < 0 || spielZug > 5) {
    return res.status(400).json({
      message: "Ungültige Eingabe, gibt bitte Zahlen zwischen 0 und 5",
    });
  }

  // ## lassen wir uns Munber zwischen 0 und 5 erstellen,
  const randomNumber = Math.floor(Math.random() * 5) + 1;

  // --------- logik ------
  let result: string = "";
  //## Falls der User die Nummer erraten hat, dann hat er gewonnen
  if (randomNumber === spielZug) {
    result = " Du hast gewonnen";
  } else {
    result = " Du hast verloren";
  }

  return res.status(201).json({
    deinZug: spielZug,
    serverZug: randomNumber,
    result,
  });
});

//------------------------------------
// ## 3. Server starten
app.listen(port, () =>
  console.log(`Im running in port http://localhost:${port}`)
);
