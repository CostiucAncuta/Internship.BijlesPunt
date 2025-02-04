import { Router, Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const router = Router();

// Create a new student
router.post("/userRegistration", async (req: Request, res: Response) => {
  try {
    // Convert the keys:
    const studentData = {
      first_name: req.body.firstName,
      last_name: req.body.lastName,
      date_of_birth: new Date(req.body.birthDate),
      school: req.body.school,
      year_of_study: req.body.studyYear,
      field_of_study: req.body.studyField,
      notes: req.body.notes,
      email: req.body.email,
      phone: req.body.phoneNumber, // assuming the student phone is passed as phoneNumber
      street_name: req.body.street,
      street_number: req.body.houseNumber, // (you might also need to handle a "bus" field if desired)
      city_name: req.body.city,
      postal_code: req.body.postalCode,
    };

    console.log("Inserting student:", studentData);
    const student = await prisma.students.create({ data: studentData });
    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Fetch all students (including their contact persons)
router.get("/userRegistration", async (_req: Request, res: Response) => {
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
