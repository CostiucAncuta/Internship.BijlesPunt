// custom.d.ts
import { User } from "@prisma/client"; // Ajusta la ruta si es necesario, o usa un tipo adecuado para tu usuario

declare global {
  namespace Express {
    interface Request {
      user?: User; // Aquí agregamos la propiedad `user` para almacenar la información del usuario autenticado
    }
  }
}
