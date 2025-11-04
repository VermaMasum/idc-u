import express from "express";
import { authenticateMiddleware } from "../utils/auth.js";
import {
  createCalendar,
  getMyCalendars,
  getCalendarById,
  updateCalendar,
  deleteCalendar,
} from "../controllers/calendarController.js";

const router = express.Router();

router.post("/", authenticateMiddleware, createCalendar);
router.get("/", authenticateMiddleware, getMyCalendars);
router.get("/:id", authenticateMiddleware, getCalendarById);
router.put("/:id", authenticateMiddleware, updateCalendar);
router.delete("/:id", authenticateMiddleware, deleteCalendar);

export default router;





