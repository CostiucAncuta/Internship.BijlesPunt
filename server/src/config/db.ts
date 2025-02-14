import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import crypto from "crypto";

const prisma = new PrismaClient().$extends({
  query: {
    students: {
      async create({ args, query }) {
        // Encrypt sensitive fields before saving
        if (args.data.email) {
          args.data.email = encrypt(args.data.email as string);
        }
        if (args.data.phone) {
          args.data.phone = encrypt(args.data.phone as string);
        }

        return query(args);
      },

      async update({ args, query }) {
        args.data.updated_at = new Date(); // Auto-update timestamp

        if (args.data.email) {
          args.data.email = encrypt(args.data.email as string);
        }
        if (args.data.phone) {
          args.data.phone = encrypt(args.data.phone as string);
        }

        return query(args);
      },
    },

    contact_persons: {
      async create({ args, query }) {
        if (args.data.email) {
          args.data.email = encrypt(args.data.email as string);
        }
        if (args.data.phone) {
          args.data.phone = encrypt(args.data.phone as string);
        }

        return query(args);
      },

      async update({ args, query }) {
        args.data.updated_at = new Date();

        if (args.data.email) {
          args.data.email = encrypt(args.data.email as string);
        }
        if (args.data.phone) {
          args.data.phone = encrypt(args.data.phone as string);
        }

        return query(args);
      },
    },
  },
});

// Encryption function (SHA-256 for demo purposes)
function encrypt(text: string) {
  return crypto.createHash("sha256").update(text).digest("hex");
}

export default prisma;

// import * as dotenv from "dotenv";

// dotenv.config();

// const pool = new Pool({
//   user: process.env.DB_USER,
//   host: process.env.DB_HOST,
//   database: process.env.DB_NAME,
//   password: process.env.DB_PASSWORD,
//   port: parseInt(process.env.DB_PORT || "5432", 10),
// });

// export default pool;
