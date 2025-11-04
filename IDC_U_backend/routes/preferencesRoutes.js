import express from "express";
import {
  authenticateMiddleware,
  authenticateAdminMiddleware,
} from "../utils/auth.js";
import {
  createOrUpdatePreferences,
  getMyPreferences,
  getPreferencesById,
  deletePreferences,
} from "../controllers/preferencesController.js";

const router = express.Router();

// Use shared auth middlewares
const authenticate = authenticateMiddleware;
const authenticateAdmin = authenticateAdminMiddleware;

// Routes
router.post("/", authenticate, createOrUpdatePreferences);
router.get("/me", authenticate, getMyPreferences);
router.get("/:id", authenticateAdmin, getPreferencesById);
router.delete("/:id", authenticateAdmin, deletePreferences);

export default router;

