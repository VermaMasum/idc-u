import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Test the database connection
prisma
  .$connect()
  .then(() => {
    console.log("Database connection successful");
  })
  .catch((error) => {
    console.error("Database connection failed:", error);
  });

export default prisma;
