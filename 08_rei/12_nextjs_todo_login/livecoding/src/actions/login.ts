"use server";

import { User } from "@/models/User";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connect } from "@/lib/mongodb";

/**********************
 * Login User
 * @param formData
 * @returns
 */
export const LoginUser = async (formData: FormData): Promise<void> => {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  //### Check Eingaben()
  if (!email || !password) {
    console.log("Daten sind nicht vollständig");
    return;
  }
  // ### Mit DB verbunden
  await connect();

  //### Check, ob es bereits ein Usert mit dieser E-mail vorhanden ist
  const user = await User.findOne({ email });
  if (!user) {
    console.log("Email/password ist falsch");
    return;
  }
  //### Check Password
  const isValidPassword = await bcrypt.compare(password, user.password);

  if (!isValidPassword) {
    console.log("Email/password ist falsch");
    return;
  }
  // ### Session-Token setzen
  const cookieStore = await cookies();

  cookieStore.set("sessionToken", String(user._id), {
    httpOnly: true,
    //secure: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24, // 1 Tag
  });
  redirect("/");
};
