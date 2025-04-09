import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";
import { encryptData, hashData, decryptData } from "../config/encrypt";

import { assertExists } from "utils/assert";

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

    // Decrypt the data before sending
    const decryptedCoaches = coaches.map((coach) => ({
      ...coach,
      firstName: decryptData(coach.firstNameEncrypted),
      lastName: decryptData(coach.lastNameEncrypted),
      socialSecurityNumber: decryptData(coach.socialSecurityNumberEncrypted),
      email: decryptData(coach.emailEncrypted),
      phoneNumber: decryptData(coach.phoneNumberEncrypted),
      street: decryptData(coach.streetEncrypted),
      houseNumber: decryptData(coach.houseNumberEncrypted),
    }));

    res.status(200).json(decryptedCoaches);
  } catch (error) {
    console.error("Error getting coaches:", error);
    res.status(500).json({ error: "Error getting coaches." });
  }
};

// export const getCoachById = async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;
//     const coach = await prisma.coach.findUnique({
//       where: {
//         id: Number(id)
//       },
//       include: { 
//         subjectsAndLevels: true
//       },
//     });

//   assertExists(coach, )

//     const decryptedCoach = {
//       ...coach,
//       firstName: decryptData(coach.firstNameEncrypted),
//       lastName: decryptData(coach.lastNameEncrypted),
//       socialSecurityNumber: decryptData(coach.socialSecurityNumberEncrypted),
//       email: decryptData(coach.emailEncrypted),
//       phoneNumber: decryptData(coach.phoneNumberEncrypted),
//       street: decryptData(coach.streetEncrypted),
//       houseNumber: decryptData(coach.houseNumberEncrypted),
//     };

//     res.status(200).json(decryptedCoach);
//   } catch (error) {
//     console.log("Error finding coach:", error);
//     res.status(500).json({ error: "Error fetching coach." });
//   }
// }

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

    // Create coach with nested subjectsAndLevels creation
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

    // Decrypt sensitive data before sending response
    const decryptedCoach = {
      ...coach,
      firstName: decryptData(coach.firstNameEncrypted),
      lastName: decryptData(coach.lastNameEncrypted),
      socialSecurityNumber: decryptData(coach.socialSecurityNumberEncrypted),
      email: decryptData(coach.emailEncrypted),
      phoneNumber: decryptData(coach.phoneNumberEncrypted),
      street: decryptData(coach.streetEncrypted),
      houseNumber: decryptData(coach.houseNumberEncrypted),
    };

    res.status(201).json(decryptedCoach);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error creating coach." });
  }
};

// export const editCoach = async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;
//     const dataToUpdate = req.body;
//     const updatedFields: any = {};

//     const setEncryptedField = (field: string, fieldName: string) => {
//       const { encrypted, hashed } = encryptAndHash(dataToUpdate[field]);
//       updatedFields[`${fieldName}Encrypted`] = encrypted;
//       updatedFields[`${fieldName}Hash`] = hashed;
//     };
    

//     if (dataToUpdate.firstName) setEncryptedField("firstName", "firstName");
//     if (dataToUpdate.lastName) setEncryptedField("lastName", "lastName");
//     if (dataToUpdate.socialSecurityNumber) setEncryptedField("socialSecurityNumber", "socialSecurityNumber");
//     if (dataToUpdate.email) setEncryptedField("email", "email");
//     if (dataToUpdate.phoneNumber) setEncryptedField("phoneNumber", "phoneNumber");
//     if (dataToUpdate.street) setEncryptedField("street", "street");
//     if (dataToUpdate.houseNumber) setEncryptedField("houseNumber", "houseNumber"); 
//     if (dataToUpdate.postalCode) updatedFields.postalCode = dataToUpdate.postalCode;
//     if (dataToUpdate.city) updatedFields.city = dataToUpdate.city;
//     if (dataToUpdate.bus !== undefined) updatedFields.bus = dataToUpdate.bus;
//     if (dataToUpdate.birthDate) updatedFields.birthDate = new Date(dataToUpdate.birthDate);
//     if (dataToUpdate.notes !== undefined) updatedFields.notes = dataToUpdate.notes;

//     const updatedCoach = await prisma.coach.update({
//       where: { id:Number(id) },
//       data: updatedFields,
//     });

//     if (dataToUpdate.subjectsAndLevels && Array.isArray(dataToUpdate.subjectsAndLevels)) {
//       await prisma.subjectLevel.deleteMany({
//         where: { coachId: Number(id) },
//       });

//       await prisma.subjectLevel.createMany({
//         data: dataToUpdate.subjectsAndLevels.map((sl: any) => ({
//           coachId: Number(id),
//           subject: sl.subject,
//           educationalLevel: sl.educationalLevel,
//         })),
//       });
//     }

//     const coachWithSubjects = await prisma.coach.findUnique({
//       where: { id: Number(id) },
//       include: { subjectsAndLevels: true },
//     });

//     const decryptedCoach = {
//       ...coachWithSubjects,
//       firstName: decryptData(coachWithSubjects!.firstNameEncrypted),
//       lastName: decryptData(coachWithSubjects!.lastNameEncrypted),
//       socialSecurityNumber: decryptData(coachWithSubjects!.socialSecurityNumberEncrypted),
//       email: decryptData(coachWithSubjects!.emailEncrypted),
//       phoneNumber: decryptData(coachWithSubjects!.phoneNumberEncrypted),
//       street: decryptData(coachWithSubjects!.streetEncrypted),
//       houseNumber: decryptData(coachWithSubjects!.houseNumberEncrypted),
//     };

//     res.status(200).json(decryptedCoach);
//   } catch (error) {
//     console.error("Error editing coach:", error);
//     res.status(500).json({ error: "Error editing coach." });
//   }
// }

export const deleteCoach = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.subjectLevel.deleteMany({
      where: {
        coachId: Number(id),
      },
    });

    await prisma.coach.delete({
      where: { id: Number(id) },
    });

    res.status(204).send();
  } catch (error) {
    console.error("Error deleting coach:", error);
    res.status(500).json({ error: "Error deleting coach." });
  }
};

export const searchCoachByName = async (req: Request, res: Response) => {
  try {
    const { firstName } = req.query;
    if (!firstName) {
      return res
        .status(400)
        .json({ error: "First name is required for search." });
    }

    const hashedName = hashData(firstName as string);
    const coaches = await prisma.coach.findMany({
      where: { firstNameHash: hashedName },
      include: {
        subjectsAndLevels: true,
      },
    });

    if (coaches.length === 0) {
      return res.status(404).json({ message: "No coaches found." });
    }

    // Decrypt the found coaches' data
    const decryptedCoaches = coaches.map((coach) => ({
      ...coach,
      firstName: decryptData(coach.firstNameEncrypted),
      lastName: decryptData(coach.lastNameEncrypted),
      socialSecurityNumber: decryptData(coach.socialSecurityNumberEncrypted),
      email: decryptData(coach.emailEncrypted),
      phoneNumber: decryptData(coach.phoneNumberEncrypted),
      street: decryptData(coach.streetEncrypted),
      houseNumber: decryptData(coach.houseNumberEncrypted),
    }));

    res.json(decryptedCoaches);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error searching for coach." });
  }
};
