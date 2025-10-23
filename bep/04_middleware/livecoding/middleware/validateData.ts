import type { Response, Request, NextFunction } from "express";
import { loadUsers, type User } from "../fs/read-write";

export function validateData(req: Request, res: Response, next: NextFunction) {
  const users: User[] = loadUsers();

  const { username, password, email } = req.body as User;

  // ##1. wir validieren den Username
  if (!username || username.length < 2 || username.trim() === "") {
    return res.status(400).json({ message: "username ist erforderlich" });
  }

  // ##2. password
  if (!password || password.length < 8 || password.trim() === "") {
    return res
      .status(400)
      .json({ message: "Das password soll mehr als 8 Zeichen haben" });
  }

  if (!email || email.trim() === "") {
    return res.status(400).json({ message: "Eine Email ist erforderlich !" });
  }
  // ## 3. email wird validiert, also falls die Email in der DB vorhanden ist
  // ## darf dieses neue OBjekt nicht erstell.
  // ## Geben eien Rückmeldung zurück
  /*  const user = users.find((user) => user.email === email);

  if (user?.email === email) {
    return res
      .status(400)
      .json({ message: "Diese Email ist bereits vorhanden !" });
  } */

  next();
}
