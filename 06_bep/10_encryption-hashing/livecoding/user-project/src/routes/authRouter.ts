import { Router } from "express";
import { createUser, loginUser } from "../controllers/authController";
import { validateBody } from "../middleware/validateBody";

export const authRouter = Router();

authRouter.post("/register", validateBody, createUser);
authRouter.post("/login", loginUser);
