import express from "express";
import { getSummerCamps, summerCamps } from "../controllers/summerCamps";

const router = express.Router();

router.post("/", summerCamps);
router.get("/", getSummerCamps);

export default router;
