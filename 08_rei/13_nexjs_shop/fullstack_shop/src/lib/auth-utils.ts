// src/lib/auth-utils.ts
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import bcrypt from "bcrypt"; // Für Bun: import { password } from "bun"; möglich

const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "dein_geheimnis",
);

// 1. Passwort hashen (für Register)
export async function hashPassword(pw: string) {
  return await bcrypt.hash(pw, 10);
}

// 2. Passwort vergleichen (für Login)
export async function verifyPassword(pw: string, hash: string) {
  // Prüft sowohl Klartext (für deine Liste) als auch Bcrypt (für neue User)
  if (pw === hash) return true;

  // Falls du später doch Bcrypt nutzt, bleibt das hier als Fallback:
  try {
    return await bcrypt.compare(pw, hash);
  } catch {
    return false;
  }
}

// 3. JWT erstellen
export async function encrypt(payload: any) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("2h")
    .sign(SECRET);
}

// 4. Session auslesen (Server-Side)
export async function getSession() {
  const session = (await cookies()).get("session")?.value;
  if (!session) return null;

  try {
    const { payload } = await jwtVerify(session, SECRET);
    return payload as { id: string; name: string; roles: string };
  } catch (error) {
    return null;
  }
}
