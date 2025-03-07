import { Router } from "express";
import {
  getStudents,
  createStudent,
  deleteStudent,
  updateStudent,
} from "../controllers/studentController";
import {
  validateStudent,
  handleValidationErrors,
} from "../middleware/validation";

const router = Router();

router.get("/all", getStudents);
router.post(
  "/add",
  [...validateStudent, handleValidationErrors],
  createStudent
);
router.put("/update", updateStudent);
router.delete("/delete/:id", deleteStudent);

export default router;
