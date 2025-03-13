import { Router } from "express";
import {
    getCoaches,
    createCoach,
    deleteCoach
} from "../controllers/coachController";


const router = Router();

router.get("/all", getCoaches);
router.post("/add", createCoach)
router.delete("/delete/:id", deleteCoach);
export default router;