import prisma from "../db.js";

const createPlan = async (req, res) => {
  try {
    const { title, description, vibe, area, userId, venueId } = req.body;

    const newPlan = await prisma.plan.create({
      data: { title, description, vibe, area, userId, venueId },
    });

    res.status(201).json({ message: "Plan created", plan: newPlan });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create plan" });
  }
};

const getAllPlans = async (req, res) => {
  try {
    const plans = await prisma.plan.findMany({
      include: {
        user: true,
        venue: true,
        calendars: true,
        reviews: true,
      },
    });
    res.json(plans);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch plans" });
  }
};

const getPlanById = async (req, res) => {
  const { id } = req.params;
  try {
    const plan = await prisma.plan.findUnique({
      where: { id: parseInt(id) },
      include: {
        user: true,
        venue: true,
        calendars: true,
        reviews: true,
      },
    });
    if (!plan) return res.status(404).json({ error: "Plan not found" });
    res.json(plan);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch plan" });
  }
};

const updatePlan = async (req, res) => {
  const { id } = req.params;
  const { title, description, vibe, area, userId, venueId } = req.body;
  try {
    const existingPlan = await prisma.plan.findUnique({
      where: { id: parseInt(id) },
    });
    if (!existingPlan) return res.status(404).json({ error: "Plan not found" });

    const updatedPlan = await prisma.plan.update({
      where: { id: parseInt(id) },
      data: { title, description, vibe, area, userId, venueId },
    });

    res.json({ message: "Plan updated successfully", plan: updatedPlan });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update plan" });
  }
};

const deletePlan = async (req, res) => {
  const { id } = req.params;
  try {
    const existingPlan = await prisma.plan.findUnique({
      where: { id: parseInt(id) },
    });
    if (!existingPlan) return res.status(404).json({ error: "Plan not found" });

    await prisma.plan.delete({ where: { id: parseInt(id) } });

    res.json({ message: "Plan deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to delete plan" });
  }
};

export { createPlan, getAllPlans, getPlanById, updatePlan, deletePlan };
