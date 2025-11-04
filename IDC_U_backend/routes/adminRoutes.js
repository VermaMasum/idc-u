import express from "express";
import { authenticateAdminToken } from "../utils/adminAuth.js";
import {
  adminRegister,
  adminLogin,
  getOnboardingTitles,
  createOnboardingTitle,
  updateOnboardingTitle,
  deleteOnboardingTitle,
  getOnboardingOptions,
  createOnboardingOptionAdmin,
  updateOnboardingOptionAdmin,
  deleteOnboardingOptionAdmin,
  createFeaturedPlan,
} from "../controllers/adminController.js";
import {
  createVenue,
  getAllVenues,
  updateVenue,
  deleteVenue,
} from "../controllers/venueController.js";

const router = express.Router();

// Admin auth
router.post("/register", adminRegister);
router.post("/login", adminLogin);

// Titles
router.get("/onboarding/titles", authenticateAdminToken, getOnboardingTitles);
router.post(
  "/onboarding/titles",
  authenticateAdminToken,
  createOnboardingTitle
);
router.put(
  "/onboarding/titles/:id",
  authenticateAdminToken,
  updateOnboardingTitle
);
router.delete(
  "/onboarding/titles/:id",
  authenticateAdminToken,
  deleteOnboardingTitle
);

// Options
router.get("/onboarding/options", authenticateAdminToken, getOnboardingOptions);
router.post(
  "/onboarding/options",
  authenticateAdminToken,
  createOnboardingOptionAdmin
);
router.put(
  "/onboarding/options/:id",
  authenticateAdminToken,
  updateOnboardingOptionAdmin
);

// Venues
router.get("/venues", authenticateAdminToken, getAllVenues);
router.post("/venues", authenticateAdminToken, createVenue);
router.put("/venues/:id", authenticateAdminToken, updateVenue);
router.delete("/venues/:id", authenticateAdminToken, deleteVenue);

// Featured Plans
router.post("/featured-plans", authenticateAdminToken, createFeaturedPlan);

router.delete(
  "/onboarding/options/:id",
  authenticateAdminToken,
  deleteOnboardingOptionAdmin
);

export default router;
