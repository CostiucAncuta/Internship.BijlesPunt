import { Router, Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const router = Router();

// Create a new student
router.post("/students", async (req: Request, res: Response) => {
  const { personalData, studentContact } = req.body;

  try {
    const student = await prisma.student.create({
      data: {
        firstName: personalData.firstName,
        lastName: personalData.lastName,
        birthDate: new Date(personalData.birthDate),
        school: personalData.school,
        studyYear: personalData.studyYear,
        studyField: personalData.studyField,
        notes: personalData.notes,
        studentContact: {
          create: {
            email: studentContact.email,
            phoneNumber: studentContact.phoneNumber,
            address: {
              create: {
                street: studentContact.address.street,
                houseNumber: studentContact.address.houseNumber,
                bus: studentContact.address.bus,
                postalCode: studentContact.address.postalCode,
                city: studentContact.address.city,
              },
            },
          },
        },
      },
    });

    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Fetch all students (including their contact persons)
router.get("/student", async (_req: Request, res: Response) => {
  try {
    const students = await prisma.student.findMany({
      include: { contactPerson: true },
    });
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

export default router;
