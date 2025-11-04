import express from "express";
import {
  authenticateMiddleware,
  authenticateAdminMiddleware,
} from "../utils/auth.js";
import {
  getAllOnboardingOptions,
  createOnboardingOption,
  deleteOnboardingOption,
} from "../controllers/onboardingController.js";

const router = express.Router();

// Use shared auth middlewares
const authenticate = authenticateMiddleware;
const authenticateAdmin = authenticateAdminMiddleware;

// Routes
router.get("/", getAllOnboardingOptions);

export default router;
