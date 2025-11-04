import prisma from "../db.js";

export const createReview = async (req, res) => {
  try {
    const userId = req.userId;
    const { planId, venueId, rating, comment } = req.body;

    // Validate input
    if (!rating || (typeof rating !== "number" && !Number.isInteger(rating))) {
      return res.status(400).json({ error: "Rating (integer) is required" });
    }

    if (!planId && !venueId) {
      return res
        .status(400)
        .json({ error: "Either planId or venueId must be provided" });
    }

    // Validate referenced entities exist
    if (planId) {
      const plan = await prisma.plan.findUnique({
        where: { id: parseInt(planId) },
      });
      if (!plan) return res.status(404).json({ error: "Plan not found" });
    }
    if (venueId) {
      const venue = await prisma.venue.findUnique({
        where: { id: parseInt(venueId) },
      });
      if (!venue) return res.status(404).json({ error: "Venue not found" });
    }

    const review = await prisma.review.create({
      data: {
        userId,
        planId: planId ? parseInt(planId) : null,
        venueId: venueId ? parseInt(venueId) : null,
        rating: parseInt(rating),
        comment,
      },
    });
    res.status(201).json({ message: "Review created", review });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create review" });
  }
};

export const listReviews = async (req, res) => {
  try {
    const { planId, venueId } = req.query;
    const where = {};
    if (planId) where.planId = parseInt(planId);
    if (venueId) where.venueId = parseInt(venueId);
    const reviews = await prisma.review.findMany({
      where,
      include: { user: true, plan: true, venue: true },
    });
    res.json(reviews);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch reviews" });
  }
};

export const deleteReview = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.review.delete({ where: { id: parseInt(id) } });
    res.json({ message: "Review deleted" });
  } catch (error) {
    console.error(error);
    if (error.code === "P2025")
      return res.status(404).json({ error: "Review not found" });
    res.status(500).json({ error: "Failed to delete review" });
  }
};



