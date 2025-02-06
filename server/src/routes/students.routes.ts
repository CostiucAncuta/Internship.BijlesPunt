import { Router } from "express";

import { createStudent, getStudents } from "../controllers/student_Controller";

const router = Router();

// Create a new student
router.post("/add", createStudent);

// Fetch all students (including their contact persons)
router.get("/all", getStudents);

export default router;
