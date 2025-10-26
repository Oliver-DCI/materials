import { Router } from "express";
import { getMultiply, getSum } from "../controllers/calculatorController.ts";

const router = Router();

router.post("/sum", getSum);
router.post("/multiply", getMultiply);

export default router;
