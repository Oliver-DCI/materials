import type { Response, Request, NextFunction } from "express";
import { loadUsers, type User } from "../fs/read-write.ts";

export function validateLogin(req: Request, res: Response, next: NextFunction) {
  const users: User[] = loadUsers();
  const { password, email } = req.body;

  // eure Code kommt hier:

  next();
}
