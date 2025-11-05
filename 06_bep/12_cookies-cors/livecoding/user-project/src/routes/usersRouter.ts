import { Router } from "express";
import { getAllUsers, getProfile } from "../controllers/userController";
import { authorizeRole, verifyFromCookie } from "../middleware/auth";

export const userRouter = Router();

userRouter.get("/me", verifyFromCookie, getProfile);
userRouter.get("/", verifyFromCookie, authorizeRole("admin"), getAllUsers);
