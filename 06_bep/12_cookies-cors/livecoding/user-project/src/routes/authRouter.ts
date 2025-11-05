import { Router } from "express";
import {
  createUser,
  loginUser,
  logOutUser,
} from "../controllers/authController";
import { validateBody } from "../middleware/validateBody";

export const authRouter = Router();

authRouter.post("/register", validateBody, createUser);
authRouter.post("/login", loginUser);
authRouter.post("/logout", logOutUser);
