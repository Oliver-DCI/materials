import { Router } from "express";
import { getUsers } from "../controllers/authController";

export const adminRouter = Router()

adminRouter.get("/", getUsers)