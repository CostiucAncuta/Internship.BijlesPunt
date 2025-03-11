import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const SECRET_KEY = process.env.JWT_SECRET;

if (!SECRET_KEY) {
  throw new Error("Secret key ontbreekt");
}

// Middleware para verificar si el usuario tiene rol ADMIN
export const verifyAdmin = (req: Request, res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    // Enviar respuesta sin retornar nada
    res.status(401).json({ error: "Ongeautoriseerd, ontbrekend token" });
    res.redirect("/admin/login")
    return; // Aquí se usa `return` para evitar que siga ejecutándose el código posterior, pero **no se debe retornar un valor**
  }

  const token = authHeader.split(" ")[1]; // Obtener el token después de "Bearer"

  try {
    const decoded: any = jwt.verify(token, SECRET_KEY);

    // Guardar el usuario decodificado para futuras validaciones
    req.user = decoded;

    // Verificar si el rol es ADMIN
    if (decoded.role !== "ADMIN") {
      res.status(403).json({
        error: "Toegang geweigerd, alleen beheerders kunnen deze actie uitvoeren",
      });
      res.redirect("/admin/login")
      return; // Evitar que el código continúe después de enviar una respuesta
    }

    // Si todo está bien, pasamos al siguiente middleware o controlador
    next();
  } catch (error) {
    // Enviar respuesta si el token es inválido o ha expirado
    res.status(401).json({ error: "Ongeldige of verlopen token" });
    return; // Similar a arriba, aquí retornamos para detener la ejecución si hay error
  }
};
