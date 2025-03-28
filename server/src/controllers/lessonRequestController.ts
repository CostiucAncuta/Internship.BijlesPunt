import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

interface lessonRequest {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    subject: string;
    level: string;
    message: string;
}

export const createLessonRequest = async (req: Request<{}, {}, lessonRequest>, res: Response) => {
    try {
        const {
            firstName,
            lastName,
            email,
            phoneNumber,
            subject,
            level,
            message,
        } = req.body;

        const newRequest = await prisma.lessonRequest.create({
            data: {
                firstName,
                lastName,
                email,
                phoneNumber,
                subject,
                level,
                message,
            },
        });

        res.status(201).json({ success: true, data: newRequest });
    } catch (error) {
        console.error("Fout bij het opslaan van lesaanvraag:", error);
        res.status(500).json({ success: false, error: "Serverfout." });
    }
};