import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const SECRET_KEY = process.env.JWT_SECRET;

if (!SECRET_KEY) {
  throw new Error("Secret key ontbreekt");
}


export const verifyAdmin = (req: Request, res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Ongeautoriseerd, ontbrekend token" });
    return;
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded: any = jwt.verify(token, SECRET_KEY);

    // Guardar el usuario decodificado para futuras validaciones
    req.user = decoded;

   
    if (decoded.role !== "ADMIN") {
      res.redirect("/pages/UsersPage")
      return;
    }

    next();
  } catch (error) {
    res.status(401).json({ error: "Ongeldige of verlopen token" });
    return;
  }
};
