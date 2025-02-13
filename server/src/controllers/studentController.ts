import prisma from "../config/prisma";
import { Request, Response } from "express";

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

    let contactPerson = null;

    if (contactPersonData) {
      contactPerson = await prisma.contactPerson.create({
        data: contactPersonData,
      });
    }

    const birthDateFormatted = new Date(birthDate);
    const student = await prisma.student.create({
      data: {
        firstName,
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

    res.status(201).json(student);
  } catch (error) {
    console.log(error);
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

    const updatedStudent = await prisma.student.update({
      where: { id: Number(id) },
      data: {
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
