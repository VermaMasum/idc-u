import express from "express";
import jwt from "jsonwebtoken";
import { verifyAdminJwt, authenticateAdminToken } from "../utils/adminAuth.js";
import {
  register,
  login,
  logout,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

const router = express.Router();

// Middleware to verify regular user JWT
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "No token provided" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    req.isAdmin = false;
    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
};

// Middleware to allow either the resource owner (user) or an admin
const authorizeUserOrAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "No token provided" });
  const token = authHeader.split(" ")[1];

  // Try admin token first
  try {
    const adminDecoded = verifyAdminJwt(token);
    req.isAdmin = true;
    req.adminEmail = adminDecoded.email;
    return next();
  } catch (e) {
    // Not an admin token, try regular user token
  }

  try {
    const userDecoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = userDecoded.id;
    req.isAdmin = false;
    // Allow if user is owner of the resource
    if (parseInt(req.params.id) === req.userId) return next();
    return res.status(403).json({ error: "Forbidden" });
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
};

router.post("/register", register);
router.post("/login", login);
router.post("/logout", authenticate, logout);
// Listing all users - admin only
router.get("/", authenticateAdminToken, getAllUsers);
// Get/Update a user - allow owner or admin
router.get("/:id", authorizeUserOrAdmin, getUserById);
router.put("/:id", authorizeUserOrAdmin, updateUser);
// Delete user - admin only
router.delete("/:id", authenticateAdminToken, deleteUser);

export default router;
