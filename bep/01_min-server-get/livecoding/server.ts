//console.log("Hello via Bun!");
import express from "express";
import type { Request, Response } from "express";
// ## 1. Express-Objekt initialisieren
// ## Express-Instanz
const app = express();

// ## 2. Port für den Server festlegen
// ## er kann zwischen [3000, 5000]  annehmen

const port: number = 3003;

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
app.get("/api/users", (req: Request, res: Response): void => {
  res.status(200).json({ message: " successfully" });
});

/* // ## toom.de/angebote
app.get("/api/angebote", (req, res) => {
  res.send("Responten Abteilung !!!");
}); */

// ## 3. Wir möchten unser Server lauschen und dafür müssen wir die Methode listen einschalten
app.listen(port, () =>
  console.log(`Im running in port http://localhost:${port}`)
);
