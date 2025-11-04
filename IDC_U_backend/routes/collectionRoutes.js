import express from "express";
import {
  createCollection,
  getAllCollections,
  getCollectionById,
  updateCollection,
  deleteCollection,
  getCollectionsByVenue,
} from "../controllers/collectionController.js";

const router = express.Router();

// Collection routes
router.post("/", createCollection);
router.get("/", getAllCollections);
router.get("/venue/:venueId", getCollectionsByVenue);
router.get("/:id", getCollectionById);
router.put("/:id", updateCollection);
router.delete("/:id", deleteCollection);

export default router;

