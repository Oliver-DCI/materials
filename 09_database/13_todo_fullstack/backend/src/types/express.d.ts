import { JwtPayload } from "./jwt.js";

import { JwtPayload } from "jsonwebtoken";

export interface UserPayload {
  id: number;
  username: string;
  email: string;
  role: string;
}

/* 
Global Namespace Extension: Durch die declare global in deiner express.ts "weiß" Express im gesamten Projekt, dass ein Request potenziell ein user-Objekt trägt.
*/

declare global {
  namespace Express {
    interface Request {
      user?: UserPayload; // Nur dein Typ, kein allgemeines JwtPayload
    }
  }
}
