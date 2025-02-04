import { Router, Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const router = Router();

// Create a new student
router.post("/userRegistration", async (req: Request, res: Response) => {
  const data = req.body;
  console.log(data);
  try {
    const student = await prisma.students.create({ data: req.body });
    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Fetch all students (including their contact persons)
router.get("/", async (_req: Request, res: Response) => {
  try {
    const students = await prisma.students.findMany({
      include: { contact_person: true },
    });
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

export default router;
