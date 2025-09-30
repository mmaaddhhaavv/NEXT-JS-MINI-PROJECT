// lib/prisma.ts
// import { PrismaClient } from "@prisma/client";
import { PrismaClient } from "../generated/prisma";

// ...rest of your code

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;