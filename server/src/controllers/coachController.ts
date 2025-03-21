import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";
import { encryptData, hashData, decryptData } from "../config/encrypt";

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

const encryptAndHash = (field: string) => {
  const encrypted = encryptData(field);
  const hashed = hashData(field);
  return { encrypted, hashed };
};

export const getCoaches = async (req: Request, res: Response) => {
  try {
    const coaches = await prisma.coach.findMany({
      include: {
        subjectsAndLevels: true, // Include the subjects and levels when fetching coaches
      },
    });

    // Decrypt data before sending response
    const processedCoaches = coaches.map((coach) => ({
      ...coach,
      firstName: decryptData(coach.firstNameEncrypted),
      lastName: decryptData(coach.lastNameEncrypted),
      socialSecurityNumber: decryptData(coach.socialSecurityNumberEncrypted),
      email: decryptData(coach.emailEncrypted),
      phoneNumber: decryptData(coach.phoneNumberEncrypted),
      street: decryptData(coach.streetEncrypted),
      houseNumber: decryptData(coach.houseNumberEncrypted),
    }));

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

    // Encrypt and hash sensitive fields
    const { encrypted: firstNameEncrypted, hashed: firstNameHash } =
      encryptAndHash(coachData.firstName);
    const { encrypted: lastNameEncrypted, hashed: lastNameHash } =
      encryptAndHash(coachData.lastName);
    const {
      encrypted: socialSecurityNumberEncrypted,
      hashed: socialSecurityNumberHash,
    } = encryptAndHash(coachData.socialSecurityNumber);
    const { encrypted: emailEncrypted, hashed: emailHash } = encryptAndHash(
      coachData.email
    );
    const { encrypted: phoneNumberEncrypted, hashed: phoneNumberHash } =
      encryptAndHash(coachData.phoneNumber);
    const { encrypted: streetEncrypted, hashed: streetHash } = encryptAndHash(
      coachData.street
    );
    const { encrypted: houseNumberEncrypted, hashed: houseNumberHash } =
      encryptAndHash(coachData.houseNumber);

    // Create coach with encrypted data
    const coach = await prisma.coach.create({
      data: {
        firstNameEncrypted,
        firstNameHash,
        lastNameEncrypted,
        lastNameHash,
        birthDate: birthDateFormatted,
        socialSecurityNumberEncrypted,
        socialSecurityNumberHash,
        notes: coachData.notes,
        emailEncrypted,
        emailHash,
        phoneNumberEncrypted,
        phoneNumberHash,
        streetEncrypted,
        streetHash,
        houseNumberEncrypted,
        houseNumberHash,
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
      include: {
        subjectsAndLevels: true,
      },
    });

    // Decrypt data for response
    const processedCoach = {
      ...coach,
      firstName: decryptData(coach.firstNameEncrypted),
      lastName: decryptData(coach.lastNameEncrypted),
      socialSecurityNumber: decryptData(coach.socialSecurityNumberEncrypted),
      email: decryptData(coach.emailEncrypted),
      phoneNumber: decryptData(coach.phoneNumberEncrypted),
      street: decryptData(coach.streetEncrypted),
      houseNumber: decryptData(coach.houseNumberEncrypted),
    };

    res.status(201).json(coach);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error creating coach." });
  }
};

export const deleteCoach = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const coachId = Number(id);

    // First verify the coach exists
    const coach = await prisma.coach.findUnique({
      where: { id: coachId },
      include: { subjectsAndLevels: true },
    });

    if (!coach) {
      return res.status(404).json({ error: "Coach not found" });
    }

    // Log deletion for audit purposes
    console.log(
      `Deleting coach with ID ${coachId} and ${coach.subjectsAndLevels.length} subject levels`
    );

    // Perform the deletion
    await prisma.coach.delete({
      where: { id: coachId },
    });

    res.status(204).send();
  } catch (error) {
    console.error("Error deleting coach:", error);
    if (error.code === "P2025") {
      // Prisma error code for record not found
      return res.status(404).json({ error: "Coach not found" });
    }
    res.status(500).json({ error: "Error deleting coach." });
  }
};

export const searchCoachByName = async (req: Request, res: Response) => {
  try {
    const { firstName, lastName } = req.query;

    let whereClause = {};
    if (firstName) {
      whereClause = {
        ...whereClause,
        firstNameHash: hashData(firstName as string),
      };
    }
    if (lastName) {
      whereClause = {
        ...whereClause,
        lastNameHash: hashData(lastName as string),
      };
    }

    const coaches = await prisma.coach.findMany({
      where: whereClause,
      include: {
        subjectsAndLevels: true,
      },
    });

    // Decrypt found coaches
    const processedCoaches = coaches.map((coach) => ({
      ...coach,
      firstName: decryptData(coach.firstNameEncrypted),
      lastName: decryptData(coach.lastNameEncrypted),
      socialSecurityNumber: decryptData(coach.socialSecurityNumberEncrypted),
      email: decryptData(coach.emailEncrypted),
      phoneNumber: decryptData(coach.phoneNumberEncrypted),
      street: decryptData(coach.streetEncrypted),
      houseNumber: decryptData(coach.houseNumberEncrypted),
    }));

    res.status(200).json(processedCoaches);
  } catch (error) {
    console.error("Error searching coaches:", error);
    res.status(500).json({ error: "Error searching coaches." });
  }
};
