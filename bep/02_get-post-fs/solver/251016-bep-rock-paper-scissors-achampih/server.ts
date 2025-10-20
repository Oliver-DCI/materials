import express, { json } from "express";
import type { Response, Request } from "express";

const app = express();

const port: number = 3998;

app.use(express.json());

app.get("/api/play", (req: Request, res: Response) => {
  return res.status(200).json({ message: " Wir sspilen gerne !" });
});
// ## 3. Schritt
const spielZug: string[] = ["stein", "papier", "schere"];

//const randomSpielzug = Math.floor(Math.random() * spielZug.length); // 0, 1, 2
//console.log(randomSpielzug); // wir bekommen hier die Indexzahlen aus dem Array Spielzug
//console.log(spielZug[randomSpielzug]); // wir bekommen hier zufällge Werte des Array SpielZugs

app.post("/api/play", (req: Request, res: Response) => {
  const move = req.body.spielZug;

  // ## Daten aus Body validieren
  if (!move) {
    return res.status(404).json({ message: "Falsche Attribut" });
  }
  // ## 3. wir schauen im Array Spielzu, ob der User im Body bzw. spielZug, valider Wert eingegeben hat

  if (!spielZug.includes(move)) {
    return res
      .status(404)
      .json({ message: `Wir erwarten  ein String : ${spielZug}` });
  }

  // ### 5. Logik
  //let result: string = "gewonnen" | "verloren" | "unenschieden";
  let result: string = "";
  const randomSpielzug = Math.floor(Math.random() * spielZug.length); // 0, 1, 2
  const serverZug = spielZug[randomSpielzug];

  console.log("######", serverZug);

  // ## unentschieden
  if (serverZug === move) {
    result = "unentschieden";
    // ## Fälle, wenn wir gewinnen würden
  } else if (
    (serverZug === "stein" && move === "schere") ||
    (serverZug === "papier" && move === "stein") ||
    (serverZug === "schere" && move === "papier")
  ) {
    result = "Du hast gewonnen";
  } else {
    result = "verloren";
  }

  return res.status(201).json({
    message: "successfully",
    serverZug: serverZug,
    spielerZug: move,
    result,
  });
});

// ## Server starten
app.listen(port, () => {
  console.log(`Im running in port: http://localhost: ${port}`);
});
