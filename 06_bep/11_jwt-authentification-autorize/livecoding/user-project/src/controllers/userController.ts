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
) => {
  /* 
    const payload = { sub: user.id}
  */
  const userPayload = req.user; // Daten kommen aus dem Middleware

  if (!userPayload || !userPayload.sub) {
    //throw CreateHttpError(401, "Nicht authentifiziert");
    return res.status(401).json({ msg: "Nicht authentifiziert" });
  }
  try {
    const userId = String(userPayload.sub); // wir holen die ID des Benutzers

    const users: User[] = await readAllUsers();

    const user = users.find((item) => item.id === userId); // user oder undefined

    if (!user) {
      throw CreateHttpError(404, "Benutzer nicht gefunden");
    }

    /* const userOutput = {
    id: user.id,
    email: user.email,
    role: user.role,
    username: user.username,
  }; */
    const { password, ...userOutput } = user;
    return res.status(200).json({ user: userOutput });
  } catch (error) {
    next();
  }
};
export const getAllUsers = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const users: User[] = await readAllUsers();
    // ## Ich erstelle eine neuen Array, bis auf die Passwörter
    const allUsersWithoutPassword = users.map(
      ({ password, ...users }) => users
    );
    console.log(allUsersWithoutPassword);

    // return res.json({ allUsersWithoutPassword: allUsersWithoutPassword });
    return res.json({ allUsersWithoutPassword: allUsersWithoutPassword });
  } catch (error) {
    next();
  }
};
