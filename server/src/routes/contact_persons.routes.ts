// import { Router, Request, Response } from "express";
// import { PrismaClient } from "@prisma/client";

// const prisma = new PrismaClient();
// const router = Router();

// // Create a new contact person
// router.post("/", async (req: Request, res: Response) => {
//   try {
//     const contactPerson = await prisma.contact_persons.create({
//       data: req.body,
//     });
//     res.status(201).json(contactPerson);
//   } catch (error) {
//     res.status(500).json({ error: (error as Error).message });
//   }
// });

// // Fetch all contact persons
// router.get("/", async (_req: Request, res: Response) => {
//   try {
//     const contactPersons = await prisma.contact_persons.findMany();
//     res.json(contactPersons);
//   } catch (error) {
//     res.status(500).json({ error: (error as Error).message });
//   }
// });

// export default router;
