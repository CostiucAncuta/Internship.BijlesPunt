import { Router } from "express";
import {
  getCoaches,
  createCoach,
  deleteCoach,
} from "../controllers/coachController";

import { verifyAdmin } from "../middleware/authMiddleware";
import {
  validateCoach,
  handleValidationErrors,
} from "../middleware/validation";

const router = Router();

router.get("/all", getCoaches);
// router.get("/search", searchCoachByName);

router.post(
  "/add",
  verifyAdmin,
  [...validateCoach, handleValidationErrors],
  createCoach
);
router.delete("/delete/:id", deleteCoach);
export default router;
