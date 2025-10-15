//console.log("Hello via Bun!");
import express from "express";
import type { Request, Response } from "express";

interface User {
  id: number;
  username: string;
}

const users: User[] = [
  { id: 1, username: "Gustav" },
  { id: 2, username: "Mandy" },
];

// ====================
// ## 1. Express-Objekt initialisieren
// ## Express-Instanz
const app = express();

// ## 2. Port für den Server festlegen
// ## er kann zwischen [3000, 5000]  annehmen

const port: number = 3003;

// ## 4. Routing-Logik für die HTTP-Methode GET
// ## GET
// ## toom.de
app.get("/", (req: Request, res: Response): void => {
  res.send("Mein erster Server !");
});

// ## toom.de/angebote
// ## Send wird verwendet für eine schnellere Lösung
app.get("/angebote", (req: Request, res: Response): void => {
  res.send("Responten Abteilung");
});

// ## Als Entwickler erwarter man mehr Informationen, deswegen verwende wir das JSON-Format
// JSON_Forma, kann mehrere Informationen annhemen.
app.get("/api/users", (req: Request, res: Response): void => {
  res.status(200).json({ message: " successfully", users });
  //res.status(200).json(users);
});

/* // ## toom.de/angebote
app.get("/api/angebote", (req, res) => {
  res.send("Responten Abteilung !!!");
}); */

// ======================= Params. ===================
// ## Tom-BSP: toom.de/werkzeuge/10 (in der URL)
// ## "/api/users/:id"
app.get("/api/users/:id", (req: Request, res: Response) => {
  const userId = Number(req.params.id);
  //console.log("userId", userId);

  // ## 2. Ungültige Eingabe prüfen (z.B. wenn jemand /users/abc eingibt)
  if (isNaN(userId)) {
    return res.status(400).json({ message: "ungültiges Format" });
  }

  // ## 3. User in der Datenquelle suchen
  // ## Wir suchen in insuren Users-Array, ein User, die ID gleich ist, die in der URL(params) eingegeben hat
  // ## Falls es nicht gibt, geben wir eine Ruckmeldung
  const user: User | undefined = users.find((user) => user.id === userId);
  //console.log(user);

  // ## 4. Wenn das User NICHT gefunden wurde (user ist undefined)
  if (!user) {
    return res
      .status(404)
      .json({ message: `Der User mit ID ${userId} wurde nicht gefunden` });
  }

  // ## 5. Erfolg: User gefunden (Status 200 OK)
  return res.status(200).json({ message: "successfully", user });
});

// ## 3. Wir möchten unser Server lauschen und dafür müssen wir die Methode listen einschalten
app.listen(port, () =>
  console.log(`Im running in port http://localhost:${port}`)
);
