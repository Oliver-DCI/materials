// src/app/actions/authActions.ts
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete("sessionToken");
  // ## Dieser Befehl ist ein "Umzug".
  // ## geht uaf eine neue Seite
  redirect("/login");
}
