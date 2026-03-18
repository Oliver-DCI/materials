import { type Request, type Response, type NextFunction } from "express";
import jwt from "jsonwebtoken";

//------verifytokne--------------------------
// ## Wer bist du?
// ## JWT prüft, ob der Benutzer existiert?
// ## wenn Benutzer nicht existiert, dann wird 401 zurückgegeben
//-----------------------------------------------------
export interface AuthRequest extends Request {
  user?: any;
}

export const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req?.headers?.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "Token ist nicht vorhanden" });
  }
  const token = authHeader.split(" ")[1];

  // ## Hier wir geprüft, ob der Token vorhanden ist
  if (!token) {
    return res.status(401).json({ error: "Token ist nicht vorhanden" });
  }

  try {
    // ## Hier wird die SecretKey mit dem Token verglichen und dies macht für uns jwt.verify()
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as any;
    // ### 2. WICHTIG: Mapping von 'sub' auf 'id'
    // Dein Token hat "sub": 4, also weisen wir das req.user.id zu
    req.user = {
      id: payload.sub, // Hier mappen wir sub -> id
      username: payload.username,
      email: payload.email,
      role: payload.role,
    };
    // login-> token -> veryfy-> getProfile
    //WICHTIG !!!!!
    next();
  } catch {
    return res.status(401).json({
      error: "Ungültiger oder abgelaufener Token",
    });
  }
};
