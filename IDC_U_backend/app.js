import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import swaggerUi from "swagger-ui-express";
import swaggerDefinitions from "./swaggerDefinitions.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Swagger setup
const specs = swaggerDefinitions;

// Swagger UI route
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

// Test route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to Date Planner API 🚀" });
});

// Import routes
import userRoutes from "./routes/userRoutes.js";
import onboardingRoutes from "./routes/onboardingRoutes.js";
import preferencesRoutes from "./routes/preferencesRoutes.js";
import planRoutes from "./routes/planRoutes.js";
import venueRoutes from "./routes/venueRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import calendarRoutes from "./routes/calendarRoutes.js";
import favoritesRoutes from "./routes/favoritesRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import collectionRoutes from "./routes/collectionRoutes.js";
import otpRoutes from "./routes/otpRoutes.js";

// Register routes
app.use("/api/users", userRoutes);
app.use("/api/onboarding", onboardingRoutes);
app.use("/api/preferences", preferencesRoutes);
app.use("/api/plans", planRoutes);
app.use("/api/venues", venueRoutes);
app.use("/api/calendars", calendarRoutes);
app.use("/api/favorites", favoritesRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/collections", collectionRoutes);
app.use("/api/otp", otpRoutes);
app.use("/api/admin", adminRoutes);

export default app;
