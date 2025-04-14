import { Router } from "express";
import {
  getStudents,
  createStudent,
  deleteStudent,
  editStudent,
  getStudentById,
} from "../controllers/studentController";

import { verifyAdmin } from "../middleware/authMiddleware";
import {
  validateStudent,
  handleValidationErrors,
} from "../middleware/validation";

const router = Router();

router.get("/", getStudents);
router.get("/:id", getStudentById);
router.post(
  "/", verifyAdmin,
  [...validateStudent, handleValidationErrors],
  createStudent
);
//TODO: Create a ENDPOINT to get a student by ID.
router.patch("/:id", editStudent);
router.delete("/:id", deleteStudent);
export default router;
