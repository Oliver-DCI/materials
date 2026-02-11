"use server";

import { verifyPassword, encrypt, hashPassword } from "@/lib/auth-utils";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getUserByEmail, createUser } from "@/lib/db/user-service";
import { User } from "@/lib/types";

/**
 * LOGIN ACTION
 */
export async function loginAction(prevState: any, formData: FormData) {
  
  try {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!email || !password) {
      return { error: "Bitte fülle alle Felder aus." };
    }

    const user = await getUserByEmail(email);

    // TEST-LOGIK: Prüfe Klartext statt Bcrypt
    const isPasswordCorrect = user && user.password === password;

    if (!isPasswordCorrect) {
      return { error: "E-Mail oder Passwort falsch." };
    }
    /* 
    if (!user || !(await verifyPassword(password, user.password))) {
      return { error: "E-Mail oder Passwort falsch." };
    }
 */
    const session = await encrypt({
      id: user.id,
      roles: user.roles,
      name: user.name,
    });

    (await cookies()).set("session", session, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      sameSite: "lax",
    });
  } catch (error) {
    // Next.js Redirects werfen intern Fehler, die wir nicht als "Error" fangen wollen
    if (error instanceof Error && error.message.includes("NEXT_REDIRECT")) {
      throw error;
    }
    console.error("Login Fehler:", error);
    return { error: "Etwas ist schiefgelaufen. Versuche es später erneut." };
  }

  redirect("/");
}

/**
 * REGISTER ACTION
 */
export async function registerAction(prevState: any, formData: FormData) {
  try {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!name || !email || !password) {
      return { error: "Alle Felder sind erforderlich." };
    }

    if (password.length < 8) {
      return { error: "Das Passwort muss mindestens 8 Zeichen lang sein." };
    }
    // Prüfen, ob der User bereits existiert
    const existingUser = await getUserByEmail(email);
    if (existingUser) {
      return { error: "Diese E-Mail wird bereits verwendet." };
    }

    // Passwort hashen (WICHTIG für Trade-Fair Sicherheit!)
    const hashedPassword = await hashPassword(password);

    // User in Datenbank erstellen
    const newUser: User = await createUser({
      name: name,
      email,
      password: hashedPassword,
      roles: "user", // Standardrolle
    });

    // Sofort einloggen nach Registrierung
    const session = await encrypt({
      id: newUser.id,
      roles: newUser.roles,
      name: newUser.name,
    });

    (await cookies()).set("session", session, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      sameSite: "lax",
    });
  } catch (error) {
    if (error instanceof Error && error.message.includes("NEXT_REDIRECT")) {
      throw error;
    }
    console.error("Registrierungs-Fehler:", error);
    return { error: "Konto konnte nicht erstellt werden." };
  }

  redirect("/"); // Willkommen im Team!
}

/**
 * LOGOUT ACTION
 */
export async function logoutAction() {
  (await cookies()).set("session", "", { expires: new Date(0) });
  redirect("/login");
}
