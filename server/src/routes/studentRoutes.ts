import { Router } from "express";
import {
  getStudents,
  createStudent,
  deleteStudent,
  updateStudent,
} from "../controllers/studentController";
import { validateStudent } from "../middleware/validation";

const router = Router();

router.get("/all", getStudents);
router.post("/add", validateStudent, createStudent);
router.put("/update", updateStudent);
router.delete("/delete/:id", deleteStudent);

export default router;
