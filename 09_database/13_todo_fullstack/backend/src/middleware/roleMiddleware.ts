//------AuthorizeRole--------------------------
// ## Darfst du das?
// ## JWT prüft, ob der Benutzer eine bestimmte Rolle hat
// ## wenn Benutzer nicht existiert, dann wird 403 zurückgegeben
// ##
//-----------------------------------------------------
import { type Response, type NextFunction } from "express";
import { type AuthRequest } from "./authMiddleware";

export const roleMiddleware = (roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    console.log("DEBUG: User Rolle im Request:", req.user?.role);
    console.log("DEBUG: Erforderliche Rollen:", roles);
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    next();
  };
};
