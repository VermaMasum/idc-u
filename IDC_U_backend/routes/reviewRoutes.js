import express from "express";
import { authenticateMiddleware } from "../utils/auth.js";
import { createReview, listReviews, deleteReview } from "../controllers/reviewController.js";

const router = express.Router();

router.post("/", authenticateMiddleware, createReview);
router.get("/", listReviews);
router.delete("/:id", authenticateMiddleware, deleteReview);

export default router;





