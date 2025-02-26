import { Prisma } from "@prisma/client";
import bcrypt from "bcryptjs";

const encryptFields = [
  "first_name",
  "last_name",
  "address",
  "email",
  "phone",
  "school",
  "field_of_study",
  "notes",
];

const prismaMiddleware: Prisma.Middleware = async (params, next) => {
  if (params.action === "create" || params.action === "update") {
    const data = params.args.data;

    // Encrypt sensitive fields before saving
    encryptFields.forEach((field) => {
      if (data[field]) {
        data[field] = bcrypt.hashSync(data[field], 10);
      }
    });

    params.args.data = data;
  }

  return next(params);
};

export default prismaMiddleware;
