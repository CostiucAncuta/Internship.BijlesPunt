import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

export const getCoaches = async (req: Request, res: Response) => {
    try {
        const coaches = await prisma.coach.findMany();
        res.status(200).json(coaches);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error getting coaches." });
    }
}

export const createCoach = async (req: Request, res: Response) => {
    try {
        const user = req.user;
        console.log("Authenticated admin:", user)

        const {
            firstName,
            lastName,
            birthDate,
            socialSecurityNumber,
            notes,
            subject,
            educationalLevel,
            email,
            phoneNumber,
            street,
            houseNumber,
            postalCode,
            city,
            bus
        } = req.body;

        const birthDateFormatted = new Date(birthDate);

        const coach = await prisma.coach.create({
            data: {
                firstName,
                lastName,
                birthDate: birthDateFormatted,
                socialSecurityNumber,
                notes,
                subject,
                educationalLevel,
                email,
                phoneNumber,
                street,
                houseNumber,
                postalCode,
                city,
                bus
            }
        });
        res.status(201).json(coach)
    } catch (error) {
console.error(error);
res.status(500).json({ error: "Error creating coach." });
    };
};

export const deleteCoach = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      await prisma.coach.delete({ where: { id: Number(id) } });
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Error deleting coach." });
    }
  };