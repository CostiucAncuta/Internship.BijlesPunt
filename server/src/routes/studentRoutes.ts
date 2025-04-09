import { Router } from "express";
import {
  getStudents,
  createStudent,
  deleteStudent,
  updateStudent,
} from "../controllers/studentController";

import { verifyAdmin } from "../middleware/authMiddleware";
import {
  validateStudent,
  handleValidationErrors,
} from "../middleware/validation";

const router = Router();

router.get("/", getStudents);
router.post(
  "/", verifyAdmin,
  [...validateStudent, handleValidationErrors],
  createStudent
);
//TODO: Create a ENDPOINT to get a student by ID.
router.put("/:id", updateStudent);
// router.delete("/:id", deleteStudent);
router.delete("/:id", deleteStudent);
export default router;
