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

router.get("/all", getStudents);
router.post(
  "/add", verifyAdmin,
  [...validateStudent, handleValidationErrors],
  createStudent
);
router.put("/update", updateStudent);
router.delete("/delete/:id", deleteStudent);

export default router;
