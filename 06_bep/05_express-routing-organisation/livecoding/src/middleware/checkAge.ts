import type { Response, Request, NextFunction } from "express";

export function checkAge(req: Request, res: Response, next: NextFunction) {
  const { age } = req.body;

  // ## ist age eine Numer?✅😎❌↪️↩️⚠️🔁🥲
  if (isNaN(Number(age))) {
    return res.status(400).json({ msg: "❌, Nur Zahlen sind zugelassen" });
  }
  // ## ist junger als 21 Jahre alt?
  if (age < 21) {
    return res.status(403).json({ msg: "Du kannst nicht wählen, Sorry 🥲" });
  }

  next();
}
