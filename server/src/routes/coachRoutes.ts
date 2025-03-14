import { Router } from "express";
import {
    getCoaches,
    createCoach,
    deleteCoach
} from "../controllers/coachController";

import { verifyAdmin } from "../middleware/authMiddleware";


const router = Router();

router.get("/all", getCoaches);
router.post("/add", verifyAdmin, createCoach)
router.delete("/delete/:id", deleteCoach);
export default router;