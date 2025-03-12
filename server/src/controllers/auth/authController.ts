import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from 'bcryptjs';
import { generateToken, generateRefreshToken, verifyRefreshToken } from "./generateToken";

const prisma = new PrismaClient();

// const tokenExp = Math.floor(Date.now() / 1000) + 60 * 60;
// const refreshTokenExp = Math.floor(Date.now() / 1000) + 7 * 24 * 60 * 60;
const cookieAge = 7 * 24 * 60 * 60 * 1000;


export const adminLogin = async (req: Request, res: Response): Promise<void> => {
   
    const { email, password } = req.body;
    console.log(req.body);

    try {
        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            res.status(401).json({ ok: false, message: "Ongeldige gebruikersnaam of wachtwoord." });
            return;
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            res.status(401).json({ ok: false, message: "Ongeldige gebruikersnaam of wachtwoord." });
            return;
        }

        // if (user.role !== "ADMIN") {
        //     res.status(403).json({ ok: false, message: "Je hebt geen toegang, allen admins toegestaan" });
        //     return;
        // }

        // const payload = {
        //     id: user.id,
        //     email: user.email,
        //     role: user.role,
        //     exp: tokenExp,
        // };

        // const refreshPayload = {
        //     id: user.id,
        //     email: user.email,
        //     role: user.role,
        //     exp: refreshTokenExp,
        // }

        const accessToken = generateToken({ id: user.id, email: user.email, role: user.role });
        const refreshToken = generateRefreshToken({ id: user.id, email: user.email, role: user.role });

        // const token = generateToken(payload)

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true, //The cookie won't be accesible with JS, avoiding XSS attacks.
            secure: process.env.NODE_ENV === 'production', //In production the cookie can be sent only in HTTPS
            // TODO: sameSite: find this information
            maxAge: cookieAge, 
          });

        res.json({ ok: true, accessToken, role: user.role, message: "Je bent ingelogd!" });
    } catch (error) {
        console.error("Inloggen mislukt:", error);
        res.status(500).json({ ok: false, message: "Inloggen mislukt. Probeer het later opnieuw." });
    }
}

export const refreshAccessToken = async (req: Request, res: Response): Promise<void> => {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
        res.status(401). json({ ok: false, message: "Geen refresh token." });
        return;
    }

    try {
        const decoded: any = verifyRefreshToken(refreshToken);
        if (!decoded) {
            res.status(403).json({ ok: false, message: "Ongeldig refresh token" });
            return;
        }

        const newAccessToken = generateToken({ id: decoded.id, email: decoded.email, role: decoded.role });

        res.json ({ ok: true, accessToken: newAccessToken });
    } catch (error) {
        console.error("Fout bij het vernieuwen van token:", error);
        res.status(500).json({ ok: false, message: "Fout bij het vernieuwen van token" });
    }
};