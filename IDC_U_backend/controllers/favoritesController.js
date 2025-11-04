import prisma from "../db.js";

export const addFavorite = async (req, res) => {
  try {
    const userId = req.userId;
    // Accept either collectionId, venueId or planId to favorite
    let { collectionId, venueId, title, planId } = req.body;

    if (!collectionId && !venueId && !planId) {
      return res
        .status(400)
        .json({ error: "collectionId, venueId or planId is required" });
    }

    // If planId provided, resolve its venue and use that to create/find a collection
    if (!collectionId && planId) {
      const plan = await prisma.plan.findUnique({
        where: { id: parseInt(planId) },
      });
      if (!plan) return res.status(404).json({ error: "Plan not found" });
      // prefer provided title if given, otherwise use plan title
      if (!title) title = plan.title;
      venueId = plan.venueId;
    }

    // If venueId provided, find or create a collection for that venue
    if (!collectionId && venueId) {
      const venue = await prisma.venue.findUnique({
        where: { id: parseInt(venueId) },
      });
      if (!venue) return res.status(404).json({ error: "Venue not found" });

      let collection = await prisma.collection.findFirst({
        where: { venueId: parseInt(venueId) },
      });
      if (!collection) {
        collection = await prisma.collection.create({
          data: { venueId: parseInt(venueId) },
        });
      }
      collectionId = collection.id;
    }

    // Prevent duplicate favorites for same user+collection
    const existing = await prisma.favorites.findFirst({
      where: { userId, collectionId: parseInt(collectionId) },
    });
    if (existing)
      return res.status(409).json({ error: "Already in favorites" });

    const fav = await prisma.favorites.create({
      data: { userId, collectionId: parseInt(collectionId), title },
    });
    const favorite = await prisma.favorites.findUnique({
      where: { id: fav.id },
      include: { collection: { include: { venue: true } } },
    });
    res.status(201).json({ message: "Added to favorites", favorite });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to add favorite" });
  }
};

export const getMyFavorites = async (req, res) => {
  try {
    const userId = req.userId;
    const favs = await prisma.favorites.findMany({
      where: { userId },
      include: { collection: { include: { venue: true } } },
      orderBy: { createdAt: "desc" },
    });
    res.json(favs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch favorites" });
  }
};

export const removeFavorite = async (req, res) => {
  try {
    const { id } = req.params;
    const fav = await prisma.favorites.findUnique({
      where: { id: parseInt(id) },
    });
    if (!fav) return res.status(404).json({ error: "Favorite not found" });
    // ensure the current user owns this favorite
    if (fav.userId !== req.userId)
      return res.status(403).json({ error: "Not allowed" });
    await prisma.favorites.delete({ where: { id: parseInt(id) } });
    res.json({ message: "Favorite removed" });
  } catch (error) {
    console.error(error);
    if (error.code === "P2025")
      return res.status(404).json({ error: "Favorite not found" });
    res.status(500).json({ error: "Failed to remove favorite" });
  }
};

export const listCollections = async (_req, res) => {
  try {
    const collections = await prisma.collection.findMany({
      include: { venue: true },
    });
    res.json(collections);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch collections" });
  }
};

export const getCollectionById = async (req, res) => {
  try {
    const { id } = req.params;
    const collection = await prisma.collection.findUnique({
      where: { id: parseInt(id) },
      include: { venue: true },
    });
    if (!collection)
      return res.status(404).json({ error: "Collection not found" });
    res.json(collection);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch collection" });
  }
};


