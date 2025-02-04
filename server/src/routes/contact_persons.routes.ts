import { Router, Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const router = Router();

// Create a new contact person
router.post("/userRegistration", async (req: Request, res: Response) => {
  try {
    const cpData = {
      first_name: req.body.cpFirstName,
      last_name: req.body.cpLastName,
      email: req.body.cpEmail,
      phone: req.body.cpPhoneNumber,
      street_name: req.body.cpStreet,
      street_number: req.body.cpHouseNumber, // Optionally include cpBus if desired
      city_name: req.body.cpCity,
      postal_code: req.body.cpPostalCode,
    };

    console.log("Inserting contact person:", cpData);
    const contactPerson = await prisma.contact_persons.create({
      data: cpData,
    });
    res.status(201).json(contactPerson);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Fetch all contact persons
router.get("/userRegistration", async (_req: Request, res: Response) => {
  try {
    const contactPersons = await prisma.contact_persons.findMany();
    res.json(contactPersons);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

export default router;
