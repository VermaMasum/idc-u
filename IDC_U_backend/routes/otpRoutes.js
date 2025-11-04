import express from "express";
import {
  sendOTP,
  verifyOTP,
  resetPassword,
  resendOTP,
} from "../controllers/otpController.js";

const router = express.Router();

// OTP routes
router.post("/send", sendOTP);
router.post("/verify", verifyOTP);
router.post("/reset-password", resetPassword);
router.post("/resend", resendOTP);

export default router;

