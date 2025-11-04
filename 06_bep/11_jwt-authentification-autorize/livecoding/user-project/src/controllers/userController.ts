import type { Request, Response, NextFunction } from "express";
import CreateHttpError from "http-errors";
import { readAllUsers, writeAllUsers } from "../services/db";
import type { User } from "../types/user";

//----------------------------
// Verwaltung von Benutzerobjekten im Allgemeinen
// Profil abrufen	GET	/api/users/me
// Alle Benutzer	GET	/api/users
// Benutzer abrufen	GET	/api/users/:id
// Benutzer aktualisieren	PUT	/api/users/:id

//-----------------------------
interface AuthRequest extends Request {
  user?: any;
}
//------------ Workflow :Login-> Token ->GET/api/users/me --------
// ## 1. LOGIN:  Der Benutzer sendet email + password.
// ## 2. Token-Erzeugung – Bei erfolgreicher Prüfung erzeugt der Server ein
//       JWT mit minimalen Claims (z. B. sub, username, role).
// ## 3. Token-Validierung – GET /api/users/me ruft verifyToken() auf; 
//       diese Middleware verifiziert die Signatur und legt das decoded Payload in req.user ab.
// ## 4. Datenfreigabe / Autorisierung – Die Route liest den echten Benutzer aus der DB (ID aus req.user.sub) und 
//       gibt die öffentlichen Felder zurück. Für Admin-Endpunkte wird zusätzlich serverseitig geprüft,
//   ob der Benutzer die Rolle admin besitzt — nur dann werden alle Daten freigegeben.
//--------------------------------------------
export const getProfile = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => { }

export const getAllUsers = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
}