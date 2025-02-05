import { Router, Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const router = Router();

// Create a new contact person
router.post("/contact-persons", async (req: Request, res: Response) => {
  const { contactPerson, studentContact } = req.body;

  try {
    const contactPersonEntry = await prisma.contactPerson.create({
      data: {
        firstName: contactPerson.details.firstName,
        lastName: contactPerson.details.lastName,
        email: contactPerson.details.email,
        phoneNumber: contactPerson.details.phoneNumber,
        addContactPerson: contactPerson.addContactPerson,
        useStudentAddress: contactPerson.useStudentAddress,
        street: contactPerson.useStudentAddress
          ? studentContact.address.street
          : contactPerson.address.street,
        houseNumber: contactPerson.useStudentAddress
          ? studentContact.address.houseNumber
          : contactPerson.address.houseNumber,
        bus: contactPerson.useStudentAddress
          ? studentContact.address.bus
          : contactPerson.address.bus,
        postalCode: contactPerson.useStudentAddress
          ? studentContact.address.postalCode
          : contactPerson.address.postalCode,
        city: contactPerson.useStudentAddress
          ? studentContact.address.city
          : contactPerson.address.city,
      },
    });

    res.status(201).json(contactPersonEntry);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Fetch all contact persons
router.get("/contact-persons", async (_req: Request, res: Response) => {
  try {
    const contactPersons = await prisma.contactPerson.findMany();
    res.json(contactPersons);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

export default router;

// const contactPerson = await prisma.contactPerson.findUnique({
//   where: { id: contactPersonId },
//   include: {
//     student: {
//       include: {
//         studentContact: {
//           include: { address: true }
//         }
//       }
//     },
//     address: true
//   }
// });

// const address = contactPerson.useStudentAddress
//   ? contactPerson.student.studentContact.address
//   : contactPerson.address;
