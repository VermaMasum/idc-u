import express from "express";
import {
  createVenue,
  getAllVenues,
  getVenueById,
  updateVenue,
  deleteVenue,
} from "../controllers/venueController.js";

const router = express.Router();

// Venue routes
router.post("/", createVenue);
router.get("/", getAllVenues);
router.get("/:id", getVenueById);
router.put("/:id", updateVenue);
router.delete("/:id", deleteVenue);

export default router;
