import prisma from "../db.js";

// Create a new collection
export const createCollection = async (req, res) => {
  try {
    const { venueId } = req.body;

    if (!venueId) {
      return res.status(400).json({ error: "venueId is required" });
    }

    // Check if venue exists
    const venue = await prisma.venue.findUnique({
      where: { id: parseInt(venueId) },
    });

    if (!venue) {
      return res.status(404).json({ error: "Venue not found" });
    }

    // Check if collection already exists for this venue
    const existingCollection = await prisma.collection.findFirst({
      where: { venueId: parseInt(venueId) },
    });

    if (existingCollection) {
      return res.status(409).json({
        error: "Collection already exists for this venue",
        collection: existingCollection,
      });
    }

    // Create new collection
    const collection = await prisma.collection.create({
      data: {
        venueId: parseInt(venueId),
      },
      include: {
        venue: true,
        favorites: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
      },
    });

    res.status(201).json({
      message: "Collection created successfully",
      collection,
    });
  } catch (error) {
    console.error("Error creating collection:", error);
    res.status(500).json({ error: "Failed to create collection" });
  }
};

// Get all collections
export const getAllCollections = async (req, res) => {
  try {
    const collections = await prisma.collection.findMany({
      include: {
        venue: true,
        favorites: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(collections);
  } catch (error) {
    console.error("Error fetching collections:", error);
    res.status(500).json({ error: "Failed to fetch collections" });
  }
};

// Get collection by ID
export const getCollectionById = async (req, res) => {
  try {
    const { id } = req.params;
    const collection = await prisma.collection.findUnique({
      where: { id: parseInt(id) },
      include: {
        venue: true,
        favorites: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
          orderBy: {
            createdAt: "desc",
          },
        },
      },
    });

    if (!collection) {
      return res.status(404).json({ error: "Collection not found" });
    }

    res.json(collection);
  } catch (error) {
    console.error("Error fetching collection:", error);
    res.status(500).json({ error: "Failed to fetch collection" });
  }
};

// Update collection (change venue)
export const updateCollection = async (req, res) => {
  try {
    const { id } = req.params;
    const { venueId } = req.body;

    if (!venueId) {
      return res.status(400).json({ error: "venueId is required" });
    }

    // Check if collection exists
    const existingCollection = await prisma.collection.findUnique({
      where: { id: parseInt(id) },
    });

    if (!existingCollection) {
      return res.status(404).json({ error: "Collection not found" });
    }

    // Check if new venue exists
    const venue = await prisma.venue.findUnique({
      where: { id: parseInt(venueId) },
    });

    if (!venue) {
      return res.status(404).json({ error: "Venue not found" });
    }

    // Check if another collection already exists for this venue
    const duplicateCollection = await prisma.collection.findFirst({
      where: {
        venueId: parseInt(venueId),
        id: { not: parseInt(id) },
      },
    });

    if (duplicateCollection) {
      return res.status(409).json({
        error: "Another collection already exists for this venue",
      });
    }

    // Update collection
    const updatedCollection = await prisma.collection.update({
      where: { id: parseInt(id) },
      data: {
        venueId: parseInt(venueId),
      },
      include: {
        venue: true,
        favorites: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
      },
    });

    res.json({
      message: "Collection updated successfully",
      collection: updatedCollection,
    });
  } catch (error) {
    console.error("Error updating collection:", error);
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Collection not found" });
    }
    res.status(500).json({ error: "Failed to update collection" });
  }
};

// Delete collection
export const deleteCollection = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if collection exists
    const collection = await prisma.collection.findUnique({
      where: { id: parseInt(id) },
      include: {
        favorites: true,
      },
    });

    if (!collection) {
      return res.status(404).json({ error: "Collection not found" });
    }

    // Check if collection has favorites
    if (collection.favorites && collection.favorites.length > 0) {
      return res.status(400).json({
        error: "Cannot delete collection with existing favorites",
        favoritesCount: collection.favorites.length,
      });
    }

    // Delete collection
    await prisma.collection.delete({
      where: { id: parseInt(id) },
    });

    res.json({ message: "Collection deleted successfully" });
  } catch (error) {
    console.error("Error deleting collection:", error);
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Collection not found" });
    }
    res.status(500).json({ error: "Failed to delete collection" });
  }
};

// Get collections by venue ID
export const getCollectionsByVenue = async (req, res) => {
  try {
    const { venueId } = req.params;
    const collections = await prisma.collection.findMany({
      where: { venueId: parseInt(venueId) },
      include: {
        venue: true,
        favorites: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(collections);
  } catch (error) {
    console.error("Error fetching collections by venue:", error);
    res.status(500).json({ error: "Failed to fetch collections" });
  }
};

