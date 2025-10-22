import type { Response, Request, NextFunction } from "express";
import { loadUsers, type User } from "../fs/read-write.ts";

const users: User[] = loadUsers();

export function validateLogin(req: Request, res: Response, next: NextFunction) {
  const { password, email } = req.body;

  // eure Code kommt hier:

  next();
}
