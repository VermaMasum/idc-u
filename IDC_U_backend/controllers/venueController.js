import prisma from "../db.js";

const createVenue = async (req, res) => {
  try {
    const {
      name,
      area,
      category,
      vibe,
      address,
      description,
      photos,
      rating,
      specialFeatures,
    } = req.body;

    const newVenue = await prisma.venue.create({
      data: {
        name,
        area,
        category,
        vibe,
        address,
        description,
        photos,
        rating,
        specialFeatures,
      },
    });

    res.status(201).json({ message: "Venue created", venue: newVenue });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create venue" });
  }
};

const getAllVenues = async (req, res) => {
  try {
    const venues = await prisma.venue.findMany({
      include: {
        plans: true,
        collections: true,
        reviews: true,
      },
    });
    res.json(venues);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch venues" });
  }
};

const getVenueById = async (req, res) => {
  const { id } = req.params;
  try {
    const venue = await prisma.venue.findUnique({
      where: { id: parseInt(id) },
      include: {
        plans: true,
        collections: true,
        reviews: true,
      },
    });
    if (!venue) return res.status(404).json({ error: "Venue not found" });
    res.json(venue);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch venue" });
  }
};

const updateVenue = async (req, res) => {
  const { id } = req.params;
  const {
    name,
    area,
    category,
    vibe,
    address,
    description,
    photos,
    rating,
    specialFeatures,
  } = req.body;
  try {
    const existingVenue = await prisma.venue.findUnique({
      where: { id: parseInt(id) },
    });
    if (!existingVenue)
      return res.status(404).json({ error: "Venue not found" });

    const updatedVenue = await prisma.venue.update({
      where: { id: parseInt(id) },
      data: {
        name,
        area,
        category,
        vibe,
        address,
        description,
        photos,
        rating,
        specialFeatures,
      },
    });

    res.json({ message: "Venue updated successfully", venue: updatedVenue });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update venue" });
  }
};

const deleteVenue = async (req, res) => {
  const { id } = req.params;
  try {
    const existingVenue = await prisma.venue.findUnique({
      where: { id: parseInt(id) },
    });
    if (!existingVenue)
      return res.status(404).json({ error: "Venue not found" });

    await prisma.venue.delete({ where: { id: parseInt(id) } });

    res.json({ message: "Venue deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to delete venue" });
  }
};

export { createVenue, getAllVenues, getVenueById, updateVenue, deleteVenue };
