import { Router } from "express";
import { createUser, loginUser } from "../controllers/authController";

export const authRouter = Router();

authRouter.post("/register", createUser);
authRouter.post("/login", loginUser);

