import express from "express";
import { getSummerCamp, summerCamp } from "../controllers/summerCamps";

const router = express.Router();

router.post("/", summerCamp);
router.get("/", getSummerCamp);

export default router;
