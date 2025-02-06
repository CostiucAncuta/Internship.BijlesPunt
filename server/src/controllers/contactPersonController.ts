import prisma from "../config/prisma";
import { Request, Response } from "express";

export const getContactPerson = async (req: Request, res: Response) => {
  try {
    const contactPersons = await prisma.contactPerson.findMany();
    res.json(contactPersons);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error getting contact persons." });
  }
};

export const createContactPerson = async (req: Request, res: Response) => {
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

    const contactPerson = await prisma.contactPerson.create({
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
    res.status(201).json(contactPerson);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error creating a contact person." });
  }
};

export const deleteContactPerson = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.contactPerson.delete({ where: { id: Number(id) } });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: "Error deleting contact person." });
  }
};

export const updateContactPerson = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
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

    const updatedContactPerson = await prisma.contactPerson.update({
      where: { id: Number(id) },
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
        updatedAt: new Date(),
      },
    });
    res.status(200).json(updatedContactPerson);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error trying to update the data." });
  }
};
