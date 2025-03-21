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

router.get("/", getCoaches);
// router.get("/search", searchCoachByName);

router.post(
  "/",
  verifyAdmin,
  [...validateCoach, handleValidationErrors],
  createCoach
);
//TODO: Create a ENDPOINT to get a coach by ID.
//TODO: Create a ENDPOINT to update a coach data.
router.delete("/:id", deleteCoach);
export default router;
