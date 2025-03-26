import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

interface ContactForm {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    subject: string;
    message: string;
}

export const contactForm = async (req: Request, res: Response) => {

    const { firstName, lastName, email, phoneNumber, subject, message }: ContactForm = req.body;

    try {
        const contactForm = await prisma.contactForm.create({
            data: {
                firstName,
                lastName,
                email,
                phoneNumber,
                subject,
                message,
            }
        })
        res.status(201).json(contactForm);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error sending message" });
    }
};

export const getContactForm = async (req: Request, res: Response) => {
    try {
        // Fetching all contact forms from the database
        const contactForms = await prisma.contactForm.findMany();
        
        // Returning the correct variable in the response
        res.status(200).json(contactForms);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error getting the contact forms" });
    }
};
