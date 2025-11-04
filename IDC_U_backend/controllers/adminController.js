import prisma from "../db.js";
import bcrypt from "bcryptjs";
import { signAdminJwt } from "../utils/adminAuth.js";

export const adminRegister = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    // Check if admin already exists
    const existingAdmin = await prisma.admin.findUnique({ where: { email } });
    if (existingAdmin) {
      return res.status(409).json({ error: "Admin already exists" });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Create admin
    const newAdmin = await prisma.admin.create({
      data: { email, passwordHash },
      select: { id: true, email: true, createdAt: true },
    });

    return res
      .status(201)
      .json({ message: "Admin registered successfully", admin: newAdmin });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Admin registration failed" });
  }
};

export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find admin in DB
    const admin = await prisma.admin.findUnique({ where: { email } });
    if (!admin) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Check password
    const ok = await bcrypt.compare(password, admin.passwordHash);
    if (!ok) return res.status(401).json({ error: "Invalid credentials" });

    const token = signAdminJwt({ email });
    return res.json({ message: "Admin login successful", token });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Admin login failed" });
  }
};

// Onboarding Titles CRUD
export const getOnboardingTitles = async (_req, res) => {
  try {
    const titles = await prisma.onboardingTitle.findMany({
      orderBy: { id: "asc" },
    });
    res.json(titles);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch titles" });
  }
};

export const createOnboardingTitle = async (req, res) => {
  try {
    const { title } = req.body;
    if (!title) return res.status(400).json({ error: "Title is required" });
    const newTitle = await prisma.onboardingTitle.create({ data: { title } });
    res.status(201).json(newTitle);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create title" });
  }
};

export const updateOnboardingTitle = async (req, res) => {
  try {
    const { id } = req.params;
    const { title } = req.body;
    const updated = await prisma.onboardingTitle.update({
      where: { id: parseInt(id) },
      data: { title },
    });
    res.json(updated);
  } catch (error) {
    console.error(error);
    if (error.code === "P2025")
      return res.status(404).json({ error: "Title not found" });
    res.status(500).json({ error: "Failed to update title" });
  }
};

export const deleteOnboardingTitle = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await prisma.onboardingTitle.delete({
      where: { id: parseInt(id) },
    });
    res.json({ message: "Title deleted", title: deleted });
  } catch (error) {
    console.error(error);
    if (error.code === "P2025")
      return res.status(404).json({ error: "Title not found" });
    res.status(500).json({ error: "Failed to delete title" });
  }
};

// Onboarding Options CRUD
export const getOnboardingOptions = async (req, res) => {
  try {
    const { titleId, step, category } = req.query;
    const where = {};
    if (titleId) where.titleId = parseInt(titleId);
    if (step) where.step = parseInt(step);
    if (category) where.category = category;
    const options = await prisma.onboardingOption.findMany({
      where,
      orderBy: [{ step: "asc" }, { category: "asc" }],
      include: { title: true },
    });
    res.json(options);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch options" });
  }
};

export const createOnboardingOptionAdmin = async (req, res) => {
  try {
    const { step, category, label, titleId } = req.body;
    if (!label) return res.status(400).json({ error: "Label is required" });
    const option = await prisma.onboardingOption.create({
      data: {
        step: step === undefined ? null : step,
        category: category || null,
        label,
        title: titleId ? { connect: { id: titleId } } : undefined,
      },
      include: { title: true },
    });
    res.status(201).json(option);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create option" });
  }
};

export const updateOnboardingOptionAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { step, category, label, titleId } = req.body;
    const option = await prisma.onboardingOption.update({
      where: { id: parseInt(id) },
      data: {
        step: step === undefined ? undefined : step,
        category,
        label,
        title: titleId
          ? { connect: { id: titleId } }
          : titleId === null
          ? { disconnect: true }
          : undefined,
      },
      include: { title: true },
    });
    res.json(option);
  } catch (error) {
    console.error(error);
    if (error.code === "P2025")
      return res.status(404).json({ error: "Option not found" });
    res.status(500).json({ error: "Failed to update option" });
  }
};

export const deleteOnboardingOptionAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await prisma.onboardingOption.delete({
      where: { id: parseInt(id) },
      include: { title: true },
    });
    res.json({ message: "Option deleted", option: deleted });
  } catch (error) {
    console.error(error);
    if (error.code === "P2025")
      return res.status(404).json({ error: "Option not found" });
    res.status(500).json({ error: "Failed to delete option" });
  }
};

// Featured Plans CRUD
export const createFeaturedPlan = async (req, res) => {
  try {
    const {
      title,
      description,
      venueId,
      scheduledTime,
      activityType,
      privacyLevel,
      notes,
      reservationStatus,
      featuredUntil,
      specialOffer,
    } = req.body;

    // Validate required fields
    if (!title || !venueId) {
      return res.status(400).json({ error: "Title and venueId are required" });
    }

    // Check if venue exists
    const venue = await prisma.venue.findUnique({
      where: { id: parseInt(venueId) },
    });

    if (!venue) {
      return res.status(404).json({ error: "Venue not found" });
    }

    const newPlan = await prisma.plan.create({
      data: {
        title,
        description,
        venueId: parseInt(venueId),
        scheduledTime: scheduledTime ? new Date(scheduledTime) : null,
        activityType,
        privacyLevel,
        notes,
        reservationStatus,
        featuredUntil: featuredUntil ? new Date(featuredUntil) : null,
        specialOffer,
      },
      include: {
        venue: true,
      },
    });

    res.status(201).json({ message: "Featured plan created", plan: newPlan });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create featured plan" });
  }
};
