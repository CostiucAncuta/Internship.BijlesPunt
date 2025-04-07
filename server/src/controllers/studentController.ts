import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";
import { encryptData, hashData, decryptData } from "../config/encrypt";
const { validationResult } = require("express-validator");

const prisma = new PrismaClient();
// Helper function to handle encryption and hashing for each field
const encryptAndHash = (field: string) => {
  const encrypted = encryptData(field);
  const hashed = hashData(field);
  return { encrypted, hashed };
};

export const getStudents = async (req: Request, res: Response) => {
  try {
    const students = await prisma.student.findMany({
      include: {
        contactPerson: true,
      }
    });

    // Decrypt data before sending response
    const processedStudents = students.map((student) => {
      return {
        ...student,
        firstName: decryptData(student.firstNameEncrypted),
        lastName: decryptData(student.lastNameEncrypted),
        email: student.emailEncrypted ? decryptData(student.emailEncrypted) : null,
        phoneNumber: student.phoneNumberEncrypted ? decryptData(student.phoneNumberEncrypted) : null,
        street: decryptData(student.streetEncrypted),
        houseNumber: decryptData(student.houseNumberEncrypted),

        contactPerson: student.contactPerson
          ? {
              id: student.contactPerson.id,
              firstName: decryptData(student.contactPerson.firstNameEncrypted),
              lastName: decryptData(student.contactPerson.lastNameEncrypted),
              email: student.contactPerson.emailEncrypted
                ? decryptData(student.contactPerson.emailEncrypted)
                : null,
              phoneNumber: student.contactPerson.phoneNumberEncrypted
                ? decryptData(student.contactPerson.phoneNumberEncrypted)
                : null,
              street: student.contactPerson.streetEncrypted
                ? decryptData(student.contactPerson.streetEncrypted)
                : "",
              houseNumber: student.contactPerson.houseNumberEncrypted
                ? decryptData(student.contactPerson.houseNumberEncrypted)
                : "",
              bus: student.contactPerson.bus,
              postalCode: student.contactPerson.postalCode,
              city: student.contactPerson.city,
            }
          : null, 
      };
    });

    res.json(processedStudents);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error getting students." });
  }
};

export const createStudent = async (req: Request, res: Response) => {
  try {
    const user = req.user; 
    console.log("Authenticated admin:", user)
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }
    const {
      firstName,
      lastName,
      birthDate,
      email,
      phoneNumber,
      school,
      studyYear,
      studyField,
      notes,
      postalCode,
      city,
      street,
      houseNumber,
      bus,
      contactPersonId,
      contactPersonData,
      showContactPerson, // Include this field
    } = req.body;

    const birthDateFormatted = new Date(birthDate);

    // Encrypt and hash sensitive fields
    const { encrypted: encryptedFirstName, hashed: firstNameHash } =
      encryptAndHash(firstName);
    console.log("Encrypted First Name:", encryptedFirstName);
    const { encrypted: encryptedLastName, hashed: lastNameHash } =
      encryptAndHash(lastName);
    const { encrypted: encryptedEmail, hashed: emailHash } =
      encryptAndHash(email);
    const { encrypted: encryptedPhoneNumber, hashed: phoneNumberHash } =
      encryptAndHash(phoneNumber);
    const { encrypted: encryptedStreet, hashed: streetHash } =
      encryptAndHash(street);
    const { encrypted: encryptedHouseNumber, hashed: houseNumberHash } =
      encryptAndHash(houseNumber);
    // Convert showContactPerson to a Boolean

    const hasContactPerson =
      showContactPerson === "true" || showContactPerson === "on";

    const result = await prisma.$transaction(async (tx) => {
      let contactPerson = null;

      // Create the contact person if there is contact person data
      if (hasContactPerson && contactPersonData) {
        contactPerson = await tx.contactPerson.create({
          data: contactPersonData,
        });
      }

      // Create the student and asign the contact person id if applies
      const student = await tx.student.create({
        data: {
          firstNameEncrypted: encryptedFirstName, // Store encrypted value
          firstNameHash, // Store hash for lookup
          lastNameEncrypted: encryptedLastName,
          lastNameHash,
          birthDate: birthDateFormatted,
          emailEncrypted: encryptedEmail,
          emailHash,
          phoneNumberEncrypted: encryptedPhoneNumber,
          phoneNumberHash,
          school,
          studyYear,
          studyField,
          notes,
          postalCode,
          city,
          streetEncrypted: encryptedStreet,
          streetHash,
          houseNumberEncrypted: encryptedHouseNumber,
          houseNumberHash,
          bus,
          contactPersonId: contactPerson
            ? contactPerson.id
            : contactPersonId || null,
        },
      });

      return student;
    });

    res.status(201).json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error creating student." });
  }
};

export const updateStudent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const {
      firstName,
      lastName,
      birthDate,
      email,
      phoneNumber,
      school,
      studyYear,
      studyField,
      notes,
      postalCode,
      city,
      street,
      houseNumber,
      bus,
    } = req.body;

    // Encrypt and hash the sensitive fields
    const { encrypted: encryptedFirstName, hashed: firstNameHash } =
      encryptAndHash(firstName);
    const { encrypted: encryptedLastName, hashed: lastNameHash } =
      encryptAndHash(lastName);
    const { encrypted: encryptedEmail, hashed: emailHash } =
      encryptAndHash(email);
    const { encrypted: encryptedPhoneNumber, hashed: phoneNumberHash } =
      encryptAndHash(phoneNumber);
    const { encrypted: encryptedStreet, hashed: streetHash } =
      encryptAndHash(street);
    const { encrypted: encryptedHouseNumber, hashed: houseNumberHash } =
      encryptAndHash(houseNumber);

    const updatedStudent = await prisma.student.update({
      where: { id: Number(id) },
      data: {
        firstNameEncrypted: encryptedFirstName,
        firstNameHash,
        lastNameEncrypted: encryptedLastName,
        lastNameHash,
        birthDate,
        emailEncrypted: encryptedEmail,
        emailHash,
        phoneNumberEncrypted: encryptedPhoneNumber,
        phoneNumberHash,
        school,
        studyYear,
        studyField,
        notes,
        postalCode,
        city,
        streetEncrypted: encryptedStreet,
        streetHash,
        houseNumberEncrypted: encryptedHouseNumber,
        houseNumberHash,
        bus,
        updatedAt: new Date(),
      },
    });

    res.status(200).json(updatedStudent);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error trying to update the data." });
  }
};

export const deleteStudent = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const studentId = Number(id);

    const student = await prisma.student.findUnique({
      where: { id: studentId },
      include: { contactPerson: true },
    });

    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }

    if (student.contactPersonId) {
      await prisma.contactPerson.delete({
        where: { id: student.contactPersonId },
      });
    }

    await prisma.student.delete({ where: { id: studentId } });

    return res.status(204).send(); 
  } catch (error) {
    console.error("Error deleting student:", error);
    return res.status(500).json({ error: "Error deleting student." });
  }
};


export const searchStudentByName = async (req: Request, res: Response) => {
  try {
    const { firstName } = req.query;
    if (!firstName) {
      return res
        .status(400)
        .json({ error: "First name is required for search." });
    }

    const hashedName = hashData(firstName as string);
    console.log("Hashed Name for search:", hashedName);

    const students = await prisma.student.findMany({
      where: { firstNameHash: hashedName },
    });

    if (students.length === 0) {
      return res.status(404).json({ message: "No students found." });
    }

    res.json(students);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error searching for student." });
  }
};
