"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/**
 * Löscht das Session-Cookie und leitet zur Startseite um
 *
 */

export async function logout() {
  const cookieStore = await cookies();

  // ## Cookie sofort löschen
  cookieStore.set("sessionToken", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0, // Sofort ablaufen lassen
  });

  redirect("/"); // Direkt zur Startseite umleiten
}
