import dotenv from "dotenv";
dotenv.config(); // load environment variables

import app from "./app.js";
import prisma from "./db.js";

const PORT = process.env.PORT || 5000;

// Check DB connection before starting server
async function startServer() {
  try {
    await prisma.$connect();
    console.log("Connected to PostgreSQL database via Prisma");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
      console.log(
        `API Documentation available at: http://localhost:${PORT}/api-docs`
      );
    });
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
}

startServer();
