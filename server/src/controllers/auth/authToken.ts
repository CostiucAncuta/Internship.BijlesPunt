import jwt, { JwtPayload } from 'jsonwebtoken';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
dotenv.config();

const prisma = new PrismaClient();

const SECRET_KEY = process.env.JWT_SECRET;

async function login(email: string) {
  try {
    // Busca el admin en la base de datos
    const admin = await prisma.admin.findUnique({
      where: { email },
    });

    // Verifica si el admin no existe
    if (!admin) {
      throw new Error("Admin not found.");
    }

    // Payload del JWT
    const payload: JwtPayload = {
      id: admin.id,
      email: admin.email,
      exp: Math.floor(Date.now() / 1000) + 60 * 60, // Expira en 1 hora
    };

    // Firmar el JWT
    const token = jwt.sign(payload, SECRET_KEY!);

    return token;
  } catch (error) {
    throw new Error(`Login failed: ${(error as Error).message}`);
  }
}

login("admin@email.com")
  .then((token) => console.log("Token JWT:", token))
  .catch((error) => console.log("Error:", error.message));
