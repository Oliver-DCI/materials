"use server";

import { User } from "@/models/User";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { connect } from "@/lib/mongodb";

/**************
 *  RegisterUser
 * @param prevState 
 * @param formData 
 * @returns
 *  
 * Wir geben ein Objekt zurück, das der Client lesen kann
 * 
 */
export const RegisterUser = async (prevState: any, formData: FormData) => {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const username = formData.get("username") as string;

  if (!email || !password || !username) {
    return { error: "Daten sind nicht vollständig" };
  }

  await connect();

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      // Statt throw error geben wir den Fehler zurück
      return { error: "Diese Email ist bereits vergeben!" };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      email,
      username,
      password: hashedPassword,
    });
  } catch (e) {
    return { error: "Datenbankfehler beim Erstellen des Users" };
  }

  // Redirect IMMER am Ende außerhalb von try-catch
  redirect("/login");
};
