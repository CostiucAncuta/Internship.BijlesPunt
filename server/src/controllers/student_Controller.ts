import { Request, Response } from "express";
import prisma from "../config/prisma";

export const getStudents = async (req: Request, res: Response) => {
  try {
    const students = await prisma.student.findMany();
    res.json(students);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error getting students." });
  }
};

export const createStudent = async (req: Request, res: Response) => {
  const { personalData } = req.body;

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
        email: personalData.email,
        phoneNumber: personalData.phoneNumber,
        address: {
          create: {
            street: personalData.address.street,
            houseNumber: personalData.address.houseNumber,
            bus: personalData.address.bus,
            postalCode: personalData.address.postalCode,
            city: personalData.address.city,
          },
        },
      },
    });
    res.status(201).json(student);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error creating student." });
  }
};

// export const updateStudent = async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;
//     const {
//       firstName: personalData.firstName,
//       lastName: personalData.lastName,
//       birthDate: new Date(personalData.birthDate),
//       school: personalData.school,
//       studyYear: personalData.studyYear,
//       studyField: personalData.studyField,
//       notes: personalData.notes,
//       email: personalData.email,
//       phoneNumber: personalData.phoneNumber,
//       address: {
//         create: {
//           street: personalData.address.street,
//           houseNumber: personalData.address.houseNumber,
//           bus: personalData.address.bus,
//           postalCode: personalData.address.postalCode,
//           city: personalData.address.city,
//         },
//       },
//     } = req.body;

//     const updatedStudent = await prisma.student.update({
//       where: { studentid: Number(id) },
//       data: {
//         firstName: personalData.firstName,
//         lastName: personalData.lastName,
//         birthDate: new Date(personalData.birthDate),
//         school: personalData.school,
//         studyYear: personalData.studyYear,
//         studyField: personalData.studyField,
//         notes: personalData.notes,
//         email: personalData.email,
//         phoneNumber: personalData.phoneNumber,
//         address: {
//           create: {
//             street: personalData.address.street,
//             houseNumber: personalData.address.houseNumber,
//             bus: personalData.address.bus,
//             postalCode: personalData.address.postalCode,
//             city: personalData.address.city,
//         updatedAt: new Date(),
//       },
//     });
//     res.status(200).json(updatedStudent);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Error trying to update the data." });
//   }
// };

// export const deleteStudent = async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;
//     await prisma.student.delete({ where: { studentid: Number(id) } });
//     res.status(204).send();
//   } catch (error) {
//     res.status(500).json({ error: "Error deleting student." });
//   }
// };
