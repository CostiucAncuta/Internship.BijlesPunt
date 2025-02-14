import { Router } from "express";
import {
  getStudents,
  createStudent,
  deleteStudent,
  updateStudent,
} from "../controllers/studentController";

const router = Router();

router.get("/all", getStudents);
router.post("/add", createStudent);
router.put("/update", updateStudent);
router.delete("/delete/:id", deleteStudent);

export default router;
