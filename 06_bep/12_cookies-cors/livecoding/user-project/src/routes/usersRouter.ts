import { Router } from "express";
import { getAllUsers, getProfile } from "../controllers/userController";
import { authorizeRole, verifyToken } from "../middleware/auth";

export const userRouter = Router();

userRouter.get("/me", verifyToken, getProfile);
userRouter.get("/", verifyToken, authorizeRole("admin"), getAllUsers);
