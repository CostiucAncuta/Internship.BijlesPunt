import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";
import { encryptData, hashData, decryptData } from "../config/encrypt";
import { assertExists } from "../utils/assert";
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

export const getStudentById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const student = await prisma.student.findUnique({
      where: { 
        id: Number(id) 
      }, 
      include: {
         contactPerson: true 
        },
    });

    assertExists(student);

    const decryptedStudent = {
      ...student,
      firstName: decryptData(student.firstNameEncrypted),
      lastName: decryptData(student.lastNameEncrypted),
      email: student.emailEncrypted ? decryptData(student.emailEncrypted) : null,
      phoneNumber: student.phoneNumberEncrypted ? decryptData(student.phoneNumberEncrypted) : null,
      birthDate: student.birthDate, 
      school: student.school,
      studyYear: student.studyYear,
      studyField: student.studyField,
      street: decryptData(student.streetEncrypted),
      houseNumber: decryptData(student.houseNumberEncrypted),
      bus: student.bus,
      city: student.city,
      postalCode: student.postalCode,
      contactPerson: student.contactPerson
        ? {
            id: student.contactPerson.id,
            firstName: decryptData(student.contactPerson.firstNameEncrypted),
            lastName: decryptData(student.contactPerson.lastNameEncrypted),
            email: decryptData(student.contactPerson.emailEncrypted),
            phoneNumber: decryptData(student.contactPerson.phoneNumberEncrypted),
            street: decryptData(student.contactPerson.streetEncrypted),
            houseNumber: decryptData(student.contactPerson.houseNumberEncrypted),
            bus: student.contactPerson.bus,
            postalCode: student.contactPerson.postalCode,
            city: student.contactPerson.city,
          }
        : null,
    };

    res.status(200).json(decryptedStudent);

  } catch (error) {
    console.log("Error finding student: ", error);
    res.status(500).json({ error: "Error fetching student." });
  }
}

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

// export const updateStudent = async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;
//     const {
//       firstName,
//       lastName,
//       birthDate,
//       email,
//       phoneNumber,
//       school,
//       studyYear,
//       studyField,
//       notes,
//       postalCode,
//       city,
//       street,
//       houseNumber,
//       bus,
//     } = req.body;

//     // Encrypt and hash the sensitive fields
//     const { encrypted: encryptedFirstName, hashed: firstNameHash } =
//       encryptAndHash(firstName);
//     const { encrypted: encryptedLastName, hashed: lastNameHash } =
//       encryptAndHash(lastName);
//     const { encrypted: encryptedEmail, hashed: emailHash } =
//       encryptAndHash(email);
//     const { encrypted: encryptedPhoneNumber, hashed: phoneNumberHash } =
//       encryptAndHash(phoneNumber);
//     const { encrypted: encryptedStreet, hashed: streetHash } =
//       encryptAndHash(street);
//     const { encrypted: encryptedHouseNumber, hashed: houseNumberHash } =
//       encryptAndHash(houseNumber);

//     const updatedStudent = await prisma.student.update({
//       where: { id: Number(id) },
//       data: {
//         firstNameEncrypted: encryptedFirstName,
//         firstNameHash,
//         lastNameEncrypted: encryptedLastName,
//         lastNameHash,
//         birthDate,
//         emailEncrypted: encryptedEmail,
//         emailHash,
//         phoneNumberEncrypted: encryptedPhoneNumber,
//         phoneNumberHash,
//         school,
//         studyYear,
//         studyField,
//         notes,
//         postalCode,
//         city,
//         streetEncrypted: encryptedStreet,
//         streetHash,
//         houseNumberEncrypted: encryptedHouseNumber,
//         houseNumberHash,
//         bus,
//         updatedAt: new Date(),
//       },
//     });

//     res.status(200).json(updatedStudent);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Error trying to update the data." });
//   }
// };

export const editStudent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const dataToUpdate = req.body;
    // delete dataToUpdate.contactPerson;
    const updatedFields: any = {};

    const setEncryptedField = (field: string, fieldName: string) => {
      const { encrypted, hashed } = encryptAndHash(dataToUpdate[field]);
      updatedFields[`${fieldName}Encrypted`] = encrypted;
      updatedFields[`${fieldName}Hash`] = hashed;
    };

    if (dataToUpdate.firstName) setEncryptedField("firstName", "firstName");
    if (dataToUpdate.lastName) setEncryptedField("lastName", "lastName");
    if (dataToUpdate.email) setEncryptedField("email", "email");
    if (dataToUpdate.phoneNumber) setEncryptedField("phoneNumber", "phoneNumber");
    if (dataToUpdate.studyYear) updatedFields.studyYear = dataToUpdate.studyYear;
    if (dataToUpdate.fieldOfStudy) updatedFields.fieldOfStudy = dataToUpdate.fieldOfStudy;
    if (dataToUpdate.school) updatedFields.school = dataToUpdate.school;
    if (dataToUpdate.street) setEncryptedField("street", "street");
    if (dataToUpdate.houseNumber) setEncryptedField("houseNumber", "houseNumber"); 
    if (dataToUpdate.postalCode) updatedFields.postalCode = dataToUpdate.postalCode;
    if (dataToUpdate.city) updatedFields.city = dataToUpdate.city;
    if (dataToUpdate.bus !== undefined) updatedFields.bus = dataToUpdate.bus;
    if (dataToUpdate.birthDate) updatedFields.birthDate = new Date(dataToUpdate.birthDate);
    
    if (dataToUpdate.contactPersonId) {
      updatedFields.contactPersonId = dataToUpdate.contactPersonId;
    } else {
      // Si no tiene contactPersonId, entonces solo actualizamos o creamos el contacto
      const updatedContactFields: any = {};
      const contact = dataToUpdate.contactPerson;
    
      if (contact) {
        const setContactEncryptedField = (field: string) => {
          const { encrypted, hashed } = encryptAndHash(contact[field]);
          updatedContactFields[`${field}Encrypted`] = encrypted;
          updatedContactFields[`${field}Hash`] = hashed;
        };
    
        if (contact.firstName) setContactEncryptedField("firstName");
        if (contact.lastName) setContactEncryptedField("lastName");
        if (contact.email) setContactEncryptedField("email");
        if (contact.phoneNumber) setContactEncryptedField("phoneNumber");
        if (contact.street) setContactEncryptedField("street");
        if (contact.houseNumber) setContactEncryptedField("houseNumber");
        if (contact.bus !== undefined) updatedContactFields.bus = contact.bus;
        if (contact.postalCode) updatedContactFields.postalCode = contact.postalCode;
        if (contact.city) updatedContactFields.city = contact.city;
      }
    
    const updatedStudent = await prisma.student.update({
      where: { id: Number(id) },
      data: updatedFields,
    });

    if (Object.keys(updatedContactFields).length > 0) {
      if (updatedStudent.contactPersonId) {
       
        await prisma.contactPerson.update({
          where: { id: updatedStudent.contactPersonId },
          data: updatedContactFields,
        });
      } else {

        const newContact = await prisma.contactPerson.create({
          data: updatedContactFields,
        });
    
        await prisma.student.update({
          where: { id: Number(id) },
          data: {
            contactPersonId: newContact.id,
          },
        });
      }
    }

    res.status(200).json({ message: "Student updated successfully." });
  } catch (error) {
    console.error("Error updating student:", error);
    res.status(500).json({ error: "Failed to update student." });
  }
}

export const deleteStudent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const studentId = Number(id);

    const student = await prisma.student.findUnique({
      where: { id: studentId },
      include: { contactPerson: true },
    });

    assertExists(student, "Student not found");

    if (student.contactPersonId) {
      await prisma.contactPerson.delete({
        where: { id: student.contactPersonId },
      });
    }

    await prisma.student.delete({ where: { id: studentId } });

    res.status(204).send(); 
  } catch (error) {
    console.error("Error deleting student:", error);
    res.status(500).json({ error: "Error deleting student." });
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
