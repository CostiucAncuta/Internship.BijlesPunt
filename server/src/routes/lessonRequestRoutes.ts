import express from "express";
import { createLessonRequest } from "../controllers/lessonRequestController";

const router = express.Router();

router.post("/", createLessonRequest);

export default router;
