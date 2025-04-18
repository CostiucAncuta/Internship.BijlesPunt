import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";
import {
  sendAdminNotificationEmail,
  sendSummerCampRegistrationEmail,
} from "../lib/brevo";

const prisma = new PrismaClient();

interface SummerCamp {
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

export const summerCamp = async (req: Request, res: Response) => {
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
  }: SummerCamp = req.body;

  try {
    //saves to DB
    const summerCamp = await prisma.summerCamp.create({
    const summerCamp = await prisma.summerCamp.create({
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

    await sendSummerCampRegistrationEmail({
      to: email,
      childFirstName: firstName,
      childLastName: lastName,
      parentFirstName: parentFirstName,
      parentLastName: parentLastName,
      phoneNumber: phoneNumber,
      address: {
        street: street,
        houseNumber: houseNumber,
        bus: bus,
        postalCode: postalCode,
        city: city,
      },
      selectedPeriod: selectedPeriod,
      dropOffBefore9: dropOffBefore9,
      pickUpAfter16: pickUpAfter16,
      notes: notes,
    });

    await sendAdminNotificationEmail({
      childName: `${firstName} ${lastName}`,
      parentName: `${parentFirstName} ${parentLastName}`,
      selectedPeriod,
      dropOffBefore9,
      pickUpAfter16,
      notes,
    });
    res.status(201).json(summerCamp);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error processing registration" });
  }
};

export const getSummerCamp = async (req: Request, res: Response) => {
  try {
    // Fetching all info from the database
    const summerCamp = await prisma.summerCamp.findMany();

    // Returning the correct variable in the response
    res.status(200).json(summerCamp);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error getting the SummerCamps info" });
  }
};
