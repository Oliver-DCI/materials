import type { Response, Request, NextFunction } from "express";

export function normalizeName(req: Request, res: Response, next: NextFunction) {
  let { name } = req.body;

  // ## Ist der Name ""?
  // ## ist age eine Numer?✅😎❌↪️↩️⚠️🔁🥲
  if (name.length === "" || typeof name !== "string") {
    return res.status(400).json({ msg: "❌, Bitte, gibt deinen Namen ein" });
  }
  // ###
  name = name.toLowerCase();

  // ## Der erster Buchstabe der Eingabe wird groß geschrieben
  req.body.name = name[0]?.toUpperCase() + name.slice(1);

  next();
}
