import prisma from "../config/prisma";
import { Request, Response } from "express";
import { encryptData, hashData, decryptData } from "../config/encrypt";

export const getStudents = async (req: Request, res: Response) => {
  try {
    const students = await prisma.student.findMany();

    // Decrypt first name before sending response
    const decryptedStudents = students.map((student) => ({
      ...student,
      firstName: decryptData(student.firstNameEncrypted),
    }));

    res.json(decryptedStudents);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error getting students." });
  }
};

export const createStudent = async (req: Request, res: Response) => {
  try {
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
    } = req.body;

    const birthDateFormatted = new Date(birthDate);

    // Encrypt first name
    const encryptedFirstName = encryptData(firstName);
    console.log("Encrypted First Name:", encryptedFirstName);

    const firstNameHash = hashData(firstName); // Hash for lookup

    const result = await prisma.$transaction(async (tx) => {
      let contactPerson = null;

      // Create the contact person if there is contact person data
      if (contactPersonData) {
        contactPerson = await tx.contactPerson.create({
          data: contactPersonData,
        });
      }

      // Create the student and asign the contact person id if applies
      const student = await tx.student.create({
        data: {
          firstNameEncrypted: encryptedFirstName, // Store encrypted value
          firstNameHash, // Store hash for lookup
          lastName,
          birthDate: birthDateFormatted,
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

    // Encrypt and hash the firstName
    const encryptedFirstName = encryptData(firstName);
    const firstNameHash = hashData(firstName);

    const updatedStudent = await prisma.student.update({
      where: { id: Number(id) },
      data: {
        firstNameEncrypted: encryptedFirstName, // Store encrypted value
        firstNameHash, // Store hashed value for search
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
        updatedAt: new Date(),
      },
    });
    res.status(200).json(updatedStudent);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error trying to update the data." });
  }
};

export const deleteStudent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.student.delete({ where: { id: Number(id) } });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: "Error deleting student." });
  }
};

export const searchStudentByName = async (req: Request, res: Response) => {
  try {
    const { firstName } = req.query;
    const hashedName = hashData(firstName as string);

    const students = await prisma.student.findMany({
      where: { firstNameHash: hashedName }, // Search by hash
    });

    res.json(students);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error searching for student." });
  }
};
