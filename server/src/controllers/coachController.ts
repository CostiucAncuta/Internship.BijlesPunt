import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

// Add interfaces for type safety
interface SubjectLevel {
  subject: string;
  educationalLevel: string;
}

interface CoachData {
  firstName: string;
  lastName: string;
  birthDate: string;
  socialSecurityNumber: string;
  notes?: string;
  email: string;
  phoneNumber: string;
  street: string;
  houseNumber: string;
  postalCode: string;
  city: string;
  bus?: string;
  subjectsAndLevels: SubjectLevel[];
}

export const getCoaches = async (req: Request, res: Response) => {
  try {
    const coaches = await prisma.coach.findMany({
      include: {
        subjectsAndLevels: true, // Include the subjects and levels when fetching coaches
      },
    });
    res.status(200).json(coaches);
  } catch (error) {
    console.error("Error getting coaches:", error);
    res.status(500).json({ error: "Error getting coaches." });
  }
};

export const createCoach = async (req: Request, res: Response) => {
  try {
    const user = req.user;
    console.log("Authenticated admin:", user);

    const coachData: CoachData = req.body;
    const birthDateFormatted = new Date(coachData.birthDate);

    // Create coach with nested subjectsAndLevels creation
    const coach = await prisma.coach.create({
      data: {
        firstName: coachData.firstName,
        lastName: coachData.lastName,
        birthDate: birthDateFormatted,
        socialSecurityNumber: coachData.socialSecurityNumber,
        notes: coachData.notes,
        email: coachData.email,
        phoneNumber: coachData.phoneNumber,
        street: coachData.street,
        houseNumber: coachData.houseNumber,
        postalCode: coachData.postalCode,
        city: coachData.city,
        bus: coachData.bus,
        subjectsAndLevels: {
          create: coachData.subjectsAndLevels.map((sl) => ({
            subject: sl.subject,
            educationalLevel: sl.educationalLevel,
          })),
        },
      },
      // Include the created subjectsAndLevels in the response
      include: {
        subjectsAndLevels: true,
      },
    });
    res.status(201).json(coach);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error creating coach." });
  }
};

export const deleteCoach = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    // Delete related SubjectLevels first (Prisma will handle this automatically due to the relation)
    await prisma.coach.delete({
      where: { id: Number(id) },
    });

    res.status(204).send();
  } catch (error) {
    console.error("Error deleting coach:", error);
    res.status(500).json({ error: "Error deleting coach." });
  }
};
