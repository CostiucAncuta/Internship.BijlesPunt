import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from 'bcryptjs';
import { generateToken } from "./generateToken";

const prisma = new PrismaClient();

export const adminLogin = async (req: Request, res: Response): Promise<void> => {
    const { email, password } = req.body;

    try {
        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            res.status(401).json({ ok: false, message: "Ongeldige gebruikersnaam" });
            return;
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            res.status(401).json({ ok: false, message: "Ongeldige wachtwoord" });
            return;
        }

        if (user.role !== "ADMIN") {
            res.status(403).json({ ok: false, message: "Je hebt geen toegang, allen admins toegestaan" });
            return;
        }

        const payload = {
            id: user.id,
            email: user.email,
            role: user.role,
            exp: Math.floor(Date.now() / 1000) + 60 * 60,
        };

        const token = generateToken(payload)

        res.cookie('jwt', token, {
            httpOnly: true, //The cookie won't be accesible with JS, avoiding XSS attacks.
            secure: process.env.NODE_ENV === 'production', //In production the cookie can be sent only in HTTPS
            // TODO: sameSite: find this information
            maxAge: 24 * 60 * 60 * 1000, 
          });

        res.json({ ok: true, token, role: user.role, message: "Je bent ingelogd als admin!" });
    } catch (error) {
        console.error("Inloggen mislukt:", error);
        res.status(500).json({ ok: false, message: "Inloggen mislukt. Probeer het later opnieuw." });
    }
}