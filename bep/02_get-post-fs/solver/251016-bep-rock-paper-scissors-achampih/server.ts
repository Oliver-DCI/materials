import express, { json } from "express";
import type { Response, Request } from "express";

const app = express();

const port: number = 3998;

app.use(express.json());

app.get("/api/play", (req: Request, res: Response) => {
  return res.status(200).json({ message: " Wir spielen gerne !" });
});
// ## 3. Schritt
const valideMoves: string[] = ["stein", "papier", "schere"];

//const randomSpielzug = Math.floor(Math.random() * spielZug.length); // 0, 1, 2
//console.log(randomSpielzug); // wir bekommen hier die Indexzahlen aus dem Array Spielzug
//console.log(spielZug[randomSpielzug]); // wir bekommen hier zufällge Werte des Array SpielZugs

app.post("/api/play", (req: Request, res: Response) => {
  const playerMove = req.body.spielZug;

  // ## Daten aus Body validieren
  // wenn spielzug, falsch gegeben würde
  if (!playerMove) {
    return res.status(404).json({ message: "Falsche Attribut" });
  }
  // ## 3. wir schauen im Array Spielzu, ob der User im Body bzw. spielZug, valider Wert eingegeben hat

  if (!valideMoves.includes(playerMove)) {
    return res
      .status(404)
      .json({ message: `Ungültiger Zug, Erlaube Züge sind : ${valideMoves}` });
  }

  // ### 5. Logik
  //let result: string = "gewonnen" | "verloren" | "unenschieden";
  let result: string = "";
  const randomSpielzug = Math.floor(Math.random() * valideMoves.length); // 0, 1, 2
  const serverZug = valideMoves[randomSpielzug];

  console.log("######", serverZug);

  // ## unentschieden
  if (serverZug === playerMove) {
    result = "unentschieden";
    // ## Fälle, wenn wir gewinnen würden
  } else if (
    (playerMove === "stein" && serverZug === "schere") ||
    (playerMove === "papier" && serverZug === "stein") ||
    (playerMove === "schere" && serverZug === "papier")
  ) {
    result = "Du hast gewonnen";
  } else {
    result = "verloren";
  }

  return res.status(201).json({
    message: "successfully",
    spielerZug: playerMove,
    serverZug: serverZug,
    result,
  });
});

// ## Server starten
app.listen(port, () => {
  console.log(`Im running in port: http://localhost: ${port}`);
});
