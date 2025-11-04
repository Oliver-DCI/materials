import type { Response, Request, NextFunction } from "express";
import CreateHttpError from "http-errors";

export function validateBody(req: Request, res: Response, next: NextFunction) {
  const { email, password, username } = req.body;

  // ###. wurden alle Eingaben eingegeben?
  if (!email || !password || !username) {
    throw CreateHttpError(
      400,
      "Username, Email und Password sind erforderlich"
    );
  }

  //----------Password validiern -----------------
  // ## Pasword > 8 zeichen
  // ## Mindesten eine Zahl :
  const hasOneDigit = /\d/.test(String(password));
  // ## Mindestens ein Großbuchstabe:
  const hasOneUppercase = /[A-Z]/.test(String(password));
  // ## Mindesten ein Sondernzeichen
  const hasOneSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(
    password
  );
  //-----------------------------------------

  if (String(password).length < 8) {
    throw CreateHttpError(
      400,
      " Das Password soll mindenstens 8 Zeichen lang sein"
    );
  }
  // ## Prüfen auf die 3 Bedingungen(Siehe oben)?
  if (!hasOneUppercase || !hasOneDigit || !hasOneSpecialChar) {
    throw CreateHttpError(
      400,
      "Passwort muss mindestens eine Zahl und einen Großbuchstaben  und ein besonder Zeichen enthalten."
    );
  }

  //----------- Email validieren ------------
  // ## is Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  //----------------------------------

  // ## ist Email?
  if (!emailRegex.test(email)) {
    throw CreateHttpError(400, "Die angegebene E-mail  ist nicht gültig");
  }

  //---------------- username Validieren
  // "Sa"
  // ## Username soll mindestens 2 Buchstaben haben
  // ## Username soll nicht leeres String annehmen
  if (String(username).trim().length < 2 || typeof username !== "string") {
    throw CreateHttpError(400, "Username muss mindenstes 2 Zeichen haben");
  }

  next();
}
