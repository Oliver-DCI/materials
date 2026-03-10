import { type DefaultSession } from "next-auth";
import { JWT as DefaultJWT } from "next-auth/jwt";

declare module "next-auth" {
  /**
   * Die Session-Struktur (was du in useSession() oder auth() siehst)
   */
  interface Session {
    user: {
      id: string;
      role: "admin" | "user" | "viewer";
      username: string;
    } & DefaultSession["user"];
  }

  /**
   * Die User-Struktur (was aus der DB kommt oder vom Provider geliefert wird)
   */
  interface User {
    id: string;
    role: "admin" | "user" | "viewer";
    username: string;
  }
}

declare module "next-auth/jwt" {
  /** Die Struktur des JSON Web Tokens */
  interface JWT extends DefaultJWT {
    id: string;
    role: "admin" | "user" | "viewer";
    username: string;
  }
}
