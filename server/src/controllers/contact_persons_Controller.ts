import { Request, Response } from "express";
import prisma from "../config/prisma";

export const getContactPerson = async (_req: Request, res: Response) => {
  try {
    const contactPersons = await prisma.contactPerson.findMany();
    res.json(contactPersons);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const createContactPerson = async (req: Request, res: Response) => {
  const { contactPerson, personalData } = req.body;

  console.log("Full request body:", req.body);

  if (!contactPerson || !contactPerson.addContactPerson) {
    return res.status(400).json({ error: "Contact person not added." });
  }

  try {
    const newAddress = await prisma.address.create({
      data: {
        street: contactPerson.useStudentAddress
          ? personalData.address.street
          : contactPerson.address.street,
        houseNumber: contactPerson.useStudentAddress
          ? personalData.address.houseNumber
          : contactPerson.address.houseNumber,
        bus: contactPerson.useStudentAddress
          ? personalData.address.bus
          : contactPerson.address.bus,
        postalCode: contactPerson.useStudentAddress
          ? personalData.address.postalCode
          : contactPerson.address.postalCode,
        city: contactPerson.useStudentAddress
          ? personalData.address.city
          : contactPerson.address.city,
      },
    });

    const newContactPerson = await prisma.contactPerson.create({
      data: {
        firstName: contactPerson.details.firstName,
        lastName: contactPerson.details.lastName,
        email: contactPerson.details.email,
        phoneNumber: contactPerson.details.phoneNumber,
        addContactPerson: contactPerson.addContactPerson,
        useStudentAddress: contactPerson.useStudentAddress,
        addressId: newAddress.id, // Store address ID instead of street, etc.
      },
    });

    res.status(201).json(newContactPerson);
  } catch (error) {
    console.error("Error creating contact person:", error);
    res.status(500).json({ error: "Error creating contact person." });
  }
};
