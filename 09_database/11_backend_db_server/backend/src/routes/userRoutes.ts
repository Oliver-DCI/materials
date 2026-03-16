import { Router } from "express";
import { getUser, UpdateUser } from "../controllers/authController";

export const userRouter = Router();

userRouter.get("/:id", getUser);
userRouter.put("/:id", UpdateUser);
