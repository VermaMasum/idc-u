import prisma from "../db.js";

export const createCalendar = async (req, res) => {
  try {
    const { planId, title, description, date, time, category } = req.body;
    const userId = req.userId;

    // Validate required fields according to Prisma schema
    if (!planId) return res.status(400).json({ error: "planId is required" });
    if (!title) return res.status(400).json({ error: "title is required" });
    if (!date) return res.status(400).json({ error: "date is required" });

    // Validate plan exists
    const plan = await prisma.plan.findUnique({
      where: { id: parseInt(planId) },
    });
    if (!plan) return res.status(404).json({ error: "Plan not found" });

    const calendar = await prisma.calendar.create({
      data: {
        userId,
        planId: parseInt(planId),
        title,
        description: description || undefined,
        date: new Date(date),
        time: time || undefined,
        category: category || undefined,
      },
    });
    res.status(201).json({ message: "Calendar created", calendar });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create calendar" });
  }
};

export const getMyCalendars = async (req, res) => {
  try {
    const userId = req.userId;
    const calendars = await prisma.calendar.findMany({
      where: { userId },
      include: { plan: true },
    });
    res.json(calendars);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch calendars" });
  }
};

export const getCalendarById = async (req, res) => {
  try {
    const { id } = req.params;
    const calendar = await prisma.calendar.findUnique({
      where: { id: parseInt(id) },
      include: { plan: true, user: true },
    });
    if (!calendar) return res.status(404).json({ error: "Calendar not found" });
    res.json(calendar);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch calendar" });
  }
};

export const updateCalendar = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, date, time, category } = req.body;
    const updated = await prisma.calendar.update({
      where: { id: parseInt(id) },
      data: {
        title,
        description,
        date: date ? new Date(date) : undefined,
        time,
        category,
      },
    });
    res.json({ message: "Calendar updated", calendar: updated });
  } catch (error) {
    console.error(error);
    if (error.code === "P2025")
      return res.status(404).json({ error: "Calendar not found" });
    res.status(500).json({ error: "Failed to update calendar" });
  }
};

export const deleteCalendar = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.calendar.delete({ where: { id: parseInt(id) } });
    res.json({ message: "Calendar deleted" });
  } catch (error) {
    console.error(error);
    if (error.code === "P2025")
      return res.status(404).json({ error: "Calendar not found" });
    res.status(500).json({ error: "Failed to delete calendar" });
  }
};


