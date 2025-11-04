import express from "express";
import { authenticateMiddleware } from "../utils/auth.js";
import {
  addFavorite,
  getMyFavorites,
  removeFavorite,
  listCollections,
  getCollectionById,
} from "../controllers/favoritesController.js";

const router = express.Router();

router.get("/collections", listCollections);
router.get("/collections/:id", getCollectionById);
router.post("/", authenticateMiddleware, addFavorite);
router.get("/", authenticateMiddleware, getMyFavorites);
router.delete("/:id", authenticateMiddleware, removeFavorite);

export default router;





