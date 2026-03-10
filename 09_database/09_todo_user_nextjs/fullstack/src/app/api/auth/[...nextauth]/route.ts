import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { User } from "@/models/index";

// In v5 definieren wir die Konfiguration direkt im Funktionsaufruf
export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Passwort", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        console.log("--- LOGIN DEBUG START ---");

        // 1. User suchen
        const dbUser = await User.findOne({
          where: { email: credentials.email },
        });

        if (!dbUser) {
          console.log("❌ USER NICHT GEFUNDEN");
          return null;
        }

        const user = dbUser.get({ plain: true });

        // 2. Passwort vergleichen
        const isValid = await bcrypt.compare(
          credentials.password as string,
          user.password,
        );

        if (!isValid) {
          console.log("❌ PASSWORT FALSCH");
          return null;
        }

        console.log("✅ LOGIN ERFOLGREICH");

        // Das Objekt, das hier zurückgegeben wird, landet im 'user' Parameter des jwt-Callbacks
        return {
          id: user.id.toString(),
          email: user.email,
          username: user.username,
          role: user.role,
        };
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      // Wenn 'user' existiert, ist es ein frischer Login
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.username = user.username;
      }
      return token;
    },
    async session({ session, token }) {
      // Hier übertragen wir die Daten vom Token in die Session
      if (session.user && token) {
        session.user.id = token.id as string;
        session.user.role = token.role as any;
        session.user.username = token.username as string;
      }
      return session;
    },
  },
});

// Next.js 16 Route Handler Export
export const { GET, POST } = handlers;
