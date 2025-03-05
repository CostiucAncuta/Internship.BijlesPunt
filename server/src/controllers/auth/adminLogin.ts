import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from 'bcryptjs';
import { generateToken } from "./generateToken";

const prisma = new PrismaClient();

export const adminLogin = async (req: Request, res: Response): Promise<void> => {
    const { email, password } = req.body;

    try {
        const admin = await prisma.admin.findUnique({
            where: { email },
        });

        if (!admin) {
            res.status(401).json({ message: "Admin not found." });
            return;
        }

        const isPasswordValid = await bcrypt.compare(password, admin.password);

        if (!isPasswordValid) {
            res.status(401).json({ message: "Wrong password." });
            return;
        }

        const payload = {
            id: admin.id,
            email: admin.email,
            exp: Math.floor(Date.now() / 1000) + 60 * 60,
        };

        const token = generateToken(payload)

        res.json({ token });
    } catch (error) {
        res.status(500).json({ error: "Login failed" });
    }
}