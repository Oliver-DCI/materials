import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware";
import { roleMiddleware } from "../middleware/roleMiddleware";
import {
  getUser,
  getUsers,
  getUserWithTodos,
  updateUser,
} from "../controllers/userController";

export const userRouter = Router();

// ## User
userRouter.get("/me", authMiddleware, getUser);
userRouter.put("/me", authMiddleware, updateUser);
// ## Admin
userRouter.get("/", authMiddleware, roleMiddleware(["admin"]), getUsers);

userRouter.get(
  "/:id/todos",
  authMiddleware,
  roleMiddleware(["admin"]),
  getUserWithTodos,
);
