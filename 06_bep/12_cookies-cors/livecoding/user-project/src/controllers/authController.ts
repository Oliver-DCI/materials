import type { Response, Request, NextFunction } from "express";
import CreateHttpError from "http-errors";
import { readAllUsers, writeAllUsers } from "../services/db";
import type { User } from "../types/user";
import { v4 as uuidv4 } from "uuid";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cookie from "cookie-parser";

const secretKey = Bun.env.JWT_SECRET_KEY || "ich-laufe-weg-200";
//--------------------------------
// Neuer Benutzer anlegen
//-----------------------------
export const createUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { username, email, password } = req.body;

  console.log(req.body);

  //### Validierung ???

  try {
    const users: User[] = await readAllUsers();

    // ## ist Email in der DB bereist vorhanden?(auf E-mail duplikat prüfen)
    const emailExists = users.some((item) => item.email === email);
    if (emailExists) {
      throw CreateHttpError(409, "Diese Email ist bereist vorhanden");
    }

    // ## Password hashing
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // ## Neuer Benutzer anlegen
    const role = "user";
    const newUser: User = {
      username: username,
      password: hashedPassword,
      id: uuidv4(),
      role: role,
      email: email,
    };

    // ## sichern und speichern
    users.push(newUser);

    await writeAllUsers(users);
    return res.status(201).json({ msg: "successfull", newUser: newUser });
  } catch (error) {
    next();
  }
};

//------------------------
// ## Login
//-------------------------

export const loginUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { email, password } = req.body;
  if (!email || !password) {
    throw CreateHttpError(400, "Password und email sind erforderlich");
  }
  try {
    const users: User[] = await readAllUsers();

    // ## email vergleichen
    const emailExist = users.some((item) => item.email === email);

    if (!emailExist) {
      throw CreateHttpError(409, "Dein Password oder deine E-mail ist falsch");
    }

    const user: User | undefined = users.find((item) => item.email === email);
    if (user === undefined) {
      throw CreateHttpError(404, "Der User wurde nicht gefunden");
    }

    // ## password vergleichen(klarPassword, Password aus der Datenbank)
    const isMachtPassword = await bcrypt.compare(password, user?.password);
    if (!isMachtPassword) {
      throw CreateHttpError(
        409,
        "Dein Password oder deine E-mail ist falsch, versuche nochmal"
      );
    }

    // ## Payload für den Token festlegen
    const payload = {
      sub: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
    };

    // ## Jetzt signieren wir unser Payload
    const token = jwt.sign(payload, secretKey, { expiresIn: "1h" });

    // ## Wir schicken unsere Token als Cookie ins Frontend
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax", // Schutz von XXS
      secure: false,
      maxAge: 360000,
    });

    //return res.json({ msg: "successfull", token: token });
    return res.json({ msg: "Login successfull" });
  } catch (error) {
    next();
  }
};

//---------------
// ## logout
// ## Damit löschen wir die Cookie im Ftrontend
//----------------------------------
export const logOutUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });
    return res.json({ message: "Logged out" });
  } catch (error) {
    next(error);
  }
};
