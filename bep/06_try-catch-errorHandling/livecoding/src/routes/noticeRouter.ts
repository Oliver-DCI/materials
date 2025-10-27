import { Router } from "express";
import { createNotice, getNotices } from "../controllers/noticeControllers.ts";

const router = Router();

router.get("/", getNotices);
router.post("/create", createNotice);

export default router;
