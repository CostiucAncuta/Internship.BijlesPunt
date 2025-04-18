import { Router } from "express";
import {
  getCoaches,
  getCoachById,
  createCoach,
  editCoach,
  deleteCoach,
} from "../controllers/coachController";

import { verifyAdmin } from "../middleware/authMiddleware";
import {
  validateCoach,
  handleValidationErrors,
} from "../middleware/validation";

const router = Router();

router.get("/", verifyAdmin, getCoaches);
// router.get("/search", searchCoachByName);

router.get("/:id", getCoachById);
router.post(
  "/",
  verifyAdmin,
  [...validateCoach, handleValidationErrors],
  createCoach
);

router.patch('/:id', verifyAdmin, editCoach);

//TODO: Create a ENDPOINT to get a coach by ID.
//TODO: Create a ENDPOINT to update a coach data.
router.delete("/:id", verifyAdmin, deleteCoach);
export default router;
