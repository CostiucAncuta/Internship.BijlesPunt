import prisma from "../config/prisma";
import { Request, Response } from "express";

export const getContactPerson = async (req: Request, res: Response) => {
    try {
        const contactPerson = await prisma.contactPerson.findMany();
        res.json(contactPerson);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error getting contact person." });
    }
}