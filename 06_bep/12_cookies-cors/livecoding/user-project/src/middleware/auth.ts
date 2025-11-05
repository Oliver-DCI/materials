// middleware/auth.ts
import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import type { JwtPayload } from "../types/jwt";
import CreateHttpError from "http-errors";

const secretKey = Bun.env.JWT_SECRET_KEY || "ich-laufe-weg-200";

export interface AuthRequest extends Request {
  user?: any;
}
//------verifytokne--------------------------
// ## Wer bist du?
// ## JWT prüft, ob der Benutzer existiert?
// ## wenn Benutzer nicht existiert, dann wird 401 zurückgegeben
//-----------------------------------------------------
export async function verifyFromCookie(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    /* const authHeader = req?.headers?.authorization;
    console.log("authHeader", authHeader);
    if (!authHeader) {
      return next(CreateHttpError(401, "Token ist nicht vorhanden"));
    }

    // ## splitten, wir möchte nur den Token aus der AuthHeader holen
    // ## [Bearer token ] splitten
    const token = authHeader.split(" ")[1]; */
    const token = req.cookies?.token;

    // ## Hier wir geprüft, ob der Token vorhanden ist
    if (!token) {
      return next(CreateHttpError(401, "Token ist nicht vorhanden"));
    }

    // ## Hier wird die SecretKey mit dem Token verglichen und dies macht für uns jwt.verify()
    const decoded = jwt.verify(token, secretKey) as JwtPayload;

    // login-> token -> veryfy-> getProfile
    //WICHTIG !!!!!
    req.user = decoded;
    //console.log("req.user", req.user);

    next();
  } catch (error) {
    next();
  }
}

//------AuthorizeRole--------------------------
// ## Darfst du das?
// ## JWT prüft, ob der Benutzer eine bestimmte Rolle hat
// ## wenn Benutzer nicht existiert, dann wird 403 zurückgegeben
// ##
//-----------------------------------------------------

export function authorizeRole(...allowed: string[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user)
      return res.status(401).json({ message: "Not authenticated" });
    const role = (req.user as any).role;
    if (!allowed.includes(role))
      return res.status(403).json({ message: "Forbidden" });
    next();
  };
}
