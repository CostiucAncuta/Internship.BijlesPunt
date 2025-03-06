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
            res.status(401).json({ ok: false, message: "Ongeldige gebruikersnaam" });
            return;
        }

        const isPasswordValid = await bcrypt.compare(password, admin.password);

        if (!isPasswordValid) {
            res.status(401).json({ message: "Ongeldige wachtwoord" });
            return;
        }

        const payload = {
            id: admin.id,
            email: admin.email,
            exp: Math.floor(Date.now() / 1000) + 60 * 60,
        };

        const token = generateToken(payload)

        res.cookie('jwt', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 60 * 60 * 1000, 
          });

        res.json({ ok: true, token, message: "U bent ingelogd!" });
    } catch (error) {
        res.status(500).json({ error: "Inloggen mislukt" });
    }
}