import type { Response, Request, NextFunction } from "express";
import CreateHttpError from "http-errors";

export function validateBody(req: Request, res: Response, next: NextFunction) {
  const { email, password, username } = req.body;

  // ###
  if (!email || !password || !username) {
    throw CreateHttpError(
      400,
      "Username, Email und Password sind erforderlich"
    );
  }
  

  //##
  if (String(password).length < 8) {
    throw CreateHttpError(
      400,
      " Das Password soll mindenstens 8 Zeichen haben"
    );
  }

  // ## ist Email?
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailRegex.test(email)) {
    throw CreateHttpError(400, "Das ist keine Gültige E-mail");
  }

  next();
}
