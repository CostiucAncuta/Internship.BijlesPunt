import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

interface SummerCamps {
  firstName: string;
  lastName: string;
  parentFirstName: string;
  parentLastName: string;
  email: string;
  phoneNumber: string;
  street: string;
  houseNumber: string;
  bus: string;
  postalCode: string;
  city: string;
  selectedPeriod: string;
  dropOffBefore9: boolean;
  pickUpAfter16: boolean;
  notes: string;
}

export const summerCamps = async (req: Request, res: Response) => {
  //gets data from request
  const {
    firstName,
    lastName,
    parentFirstName,
    parentLastName,
    email,
    phoneNumber,
    street,
    houseNumber,
    bus,
    postalCode,
    city,
    selectedPeriod,
    dropOffBefore9,
    pickUpAfter16,
    notes,
  }: SummerCamps = req.body;

  try {
    //saves to DB
    const summerCamps = await prisma.summerCamps.create({
      data: {
        firstName,
        lastName,
        parentFirstName,
        parentLastName,
        email,
        phoneNumber,
        street,
        houseNumber,
        bus,
        postalCode,
        city,
        selectedPeriod,
        dropOffBefore9,
        pickUpAfter16,
        notes,
      },
    });
    res.status(201).json(summerCamps);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error sending message" });
  }
};

export const getSummerCamps = async (req: Request, res: Response) => {
  try {
    // Fetching all info from the database
    const summerCamps = await prisma.summerCamps.findMany();

    // Returning the correct variable in the response
    res.status(200).json(summerCamps);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error getting the SummerCamps info" });
  }
};
