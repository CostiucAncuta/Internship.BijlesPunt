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
  // const { contactPerson, personalData } = req.body;

  // console.log("Full request body:", req.body);

  // if (!contactPerson || !contactPerson.addContactPerson) {
  //   return res.status(400).json({ error: "Contact person not added." });

  try {
    const {
      firstName,
      lastName,
      email,
      phoneNumber,
      street,
      houseNumber,
      bus,
      postalCode,
      city,
    } = req.body;
    console.log("Full request body:", req.body);

    const newContactPerson = await prisma.contactPerson.create({
      data: {
        firstName,
        lastName,
        email,
        phoneNumber,
        street,
        houseNumber,
        bus,
        postalCode,
        city,
        addContactPerson: false,
        useStudentAddress: false,
      },
    });

    // data: {
    //   firstName: contactPerson.details.firstName,
    //   lastName: contactPerson.details.lastName,
    //   email: contactPerson.details.email,
    //   phoneNumber: contactPerson.details.phoneNumber,
    //   addContactPerson: contactPerson.addContactPerson,
    //   useStudentAddress: contactPerson.useStudentAddress,

    //   // Use student address if selected, otherwise store inputted contact person address
    //   street: contactPerson.useStudentAddress
    //     ? personalData.street
    //     : contactPerson.details.street,
    //   houseNumber: contactPerson.useStudentAddress
    //     ? personalData.houseNumber
    //     : contactPerson.details.houseNumber,
    //   bus: contactPerson.useStudentAddress
    //     ? personalData.bus
    //     : contactPerson.details.bus,
    //   postalCode: contactPerson.useStudentAddress
    //     ? personalData.postalCode
    //     : contactPerson.details.postalCode,
    //   city: contactPerson.useStudentAddress
    //     ? personalData.city
    //     : contactPerson.details.city,
    // },

    res.status(201).json(newContactPerson);
  } catch (error) {
    console.error("Error creating contact person:", error);
    res.status(500).json({ error: "Error creating contact person." });
  }
};
