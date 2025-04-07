import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from 'bcryptjs';
import { generateToken, generateRefreshToken, verifyRefreshToken } from "./generateToken";

const prisma = new PrismaClient();

// const tokenExp = Math.floor(Date.now() / 1000) + 60 * 60;
// const refreshTokenExp = Math.floor(Date.now() / 1000) + 7 * 24 * 60 * 60;
const cookieAge = 7 * 24 * 60 * 60 * 1000;

const hashRefreshToken = (refreshToken: string) => {
    return bcrypt.hash(refreshToken, 10);
  };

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

        const accessToken = generateToken({ id: user.id, name: user.name, email: user.email, role: user.role });
        const refreshToken = generateRefreshToken({ id: user.id, name: user.name, email: user.email, role: user.role });

        const hashedfRefreshToken = await hashRefreshToken(refreshToken);

        await prisma.user.update({
            where: { id: user.id },
            data: { refreshToken: hashedfRefreshToken },
        })

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true, //The cookie won't be accesible with JS, avoiding XSS attacks.
            secure: process.env.NODE_ENV === 'production', //In production the cookie can be sent only in HTTPS
            sameSite: 'strict', //Other sites can't use your cookies
            maxAge: cookieAge, 
          });

        res.json({ ok: true, role: user.role, accessToken, message: "Je bent ingelogd!" });
    } catch (error) {
        console.error("Inloggen mislukt:", error);
        res.status(500).json({ ok: false, message: "Inloggen mislukt. Probeer het later opnieuw." });
    }
}

const verifyHashedRefreshToken = async (storedHash: string, refreshToken: string) => {
    return bcrypt.compare(refreshToken, storedHash);
};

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

        const user = await prisma.user.findUnique({
            where: { id: decoded.id },
        });

        if (!user || !user.refreshToken) {
            res.status(403).json({ ok: false, message: "Refresh token is ongeldig of verlopen." });
            return;
        }
        

        const isTokenValid = await verifyHashedRefreshToken(user.refreshToken, refreshToken);
        if (!isTokenValid) {
            res.status(403).json({ ok: false, message: "Refresh token is ongeldig of verlopen." });
            return;
        }

        const newAccessToken = generateToken({ id: decoded.id, name: decoded.name, email: decoded.email, role: decoded.role });
        const newRefreshToken = generateRefreshToken({ id: user.id,  email: user.email, role: user.role });

        const hashedNewRefreshToken = await hashRefreshToken(newRefreshToken);
        await prisma.user.update({
            where: { id: user.id },
            data: { refreshToken: hashedNewRefreshToken },
        });

        res.cookie('refreshToken', newRefreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: cookieAge,
        });

        res.json ({ ok: true, accessToken: newAccessToken });
    } catch (error) {
        console.error("Fout bij het vernieuwen van token:", error);
        res.status(500).json({ ok: false, message: "Fout bij het vernieuwen van token" });
    }
};

export const logout = async (req: Request, res: Response): Promise <void> => {
    const { refreshToken } = req.cookies;

    if (!refreshToken) {
        res.status(204).send();
        return;
    }

    try {
        await prisma.user.updateMany({
            where: { refreshToken },
            data: { refreshToken: null },
        });

        res.clearCookie('refreshToken', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
        });
        res.status(200).json({ ok: true, message: "Uitgelogd!" });
    } catch (error) {
        console.error("Error trying to log in: ", error);
        res.status(500).json({ ok: false, message: "Fout bij het uitloggen." });
    }
};