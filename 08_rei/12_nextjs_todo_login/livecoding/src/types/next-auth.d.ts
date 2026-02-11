// src/types/next-auth.d.ts
import NextAuth, { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string; // Hier fügen wir die id hinzu
    } & DefaultSession["user"];
  }
}
