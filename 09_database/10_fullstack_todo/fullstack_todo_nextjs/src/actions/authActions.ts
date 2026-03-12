"use server";
import { User, Todo } from "@/models";
//import { User } from "@/models/User";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/**
 *
 * @param formData
 * @returns
 */
export const LoginUser = async (formData: FormData): Promise<void> => {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    console.log("Email oder Password ist falsch");
    return;
  }

  // ##  Nach User im DB finden
  // ## Sequelize nutzt findOne({ where: { ... } })
  //const user = { emai: "hallo", id: 1 };
  const user = await User.findOne({
    where: { email },
  });
  // ## Existiter user??
  if (!user) {
    console.log("Email oder Password ist falsch");
    return;
  }
  // ### Password vergleichen?
  const isValidPassword = await bcrypt.compare(password, user.password);
  if (!isValidPassword) {
    console.log("Email oder Password ist falsch");
    return;
  }

  const cookieStore = await cookies();
  cookieStore.set("sessionToken", String(user.id), {
    // id statt _id
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24,
  });

  redirect("/");
};

/**
 *
 * @param prevState
 * @param formData
 * @returns
 */
export const RegisterUser = async (prevState: any, formData: FormData) => {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const username = formData.get("username") as string;

  // ## 1. Validierung
  if (!email || !password || !username) {
    return { error: "Alle Felder sind Pflichtfelder." };
  }
  if (password.length < 8) {
    return { error: "Passwort muss mindestens 8 Zeichen lang sein." };
  }

  try {
    // ## 2. Check existierender User (Sequelize Syntax)
    // ## Sequelize nutzt findOne({ where: { ... } })

    const existingUser = await User.findOne({
      where: { email },
    });
    if (existingUser) {
      return { error: "Diese Email ist bereits vergeben!" };
    }

    //##
    //const hashedPassword = await bcrypt.hash(password, 10)
    // ## 3. User erstellen

    await User.create({
      username,
      email,
      password: password,
    });
  } catch (e: any) {
    console.error(e);
    return { error: "Fehler bei der Registrierung." };
  }

  redirect("/login");
  // redirect("/") => home-verzeichnis
};
