//This file, exports PrismaClient, making it accessible from all the files.

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default prisma;
