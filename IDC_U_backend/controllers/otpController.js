import prisma from "../db.js";
import bcrypt from "bcryptjs";

// Generate a random 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Send OTP for forgot password
export const sendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      // Don't reveal if user exists or not for security
      return res.json({
        message: "If an account exists with this email, an OTP has been sent",
      });
    }

    // Generate OTP
    const otp = generateOTP();
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 10); // OTP expires in 10 minutes

    // Delete any existing unused OTPs for this email
    await prisma.oTP.deleteMany({
      where: {
        email,
        type: "FORGOT_PASSWORD",
        used: false,
      },
    });

    // Create new OTP
    await prisma.oTP.create({
      data: {
        email,
        otp,
        type: "FORGOT_PASSWORD",
        expiresAt,
      },
    });

    // In production, send OTP via email/SMS
    // For now, we'll log it (remove this in production)
    console.log(`OTP for ${email}: ${otp} (expires in 10 minutes)`);

    res.json({
      message: "OTP sent successfully",
      // Remove this in production - only for development
      otp: process.env.NODE_ENV === "development" ? otp : undefined,
      expiresIn: "10 minutes",
    });
  } catch (error) {
    console.error("Error sending OTP:", error);
    res.status(500).json({ error: "Failed to send OTP" });
  }
};

// Verify OTP
export const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ error: "Email and OTP are required" });
    }

    // Find the OTP
    const otpRecord = await prisma.oTP.findFirst({
      where: {
        email,
        otp,
        type: "FORGOT_PASSWORD",
        used: false,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    if (!otpRecord) {
      return res.status(400).json({ error: "Invalid or expired OTP" });
    }

    // Check if OTP is expired
    if (new Date() > otpRecord.expiresAt) {
      return res.status(400).json({ error: "OTP has expired" });
    }

    // Mark OTP as used
    await prisma.oTP.update({
      where: { id: otpRecord.id },
      data: { used: true },
    });

    res.json({
      message: "OTP verified successfully",
      verified: true,
    });
  } catch (error) {
    console.error("Error verifying OTP:", error);
    res.status(500).json({ error: "Failed to verify OTP" });
  }
};

// Reset password with OTP
export const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
      return res.status(400).json({
        error: "Email, OTP, and new password are required",
      });
    }

    // Validate password length
    if (newPassword.length < 6) {
      return res.status(400).json({
        error: "Password must be at least 6 characters long",
      });
    }

    // Find the OTP
    const otpRecord = await prisma.oTP.findFirst({
      where: {
        email,
        otp,
        type: "FORGOT_PASSWORD",
        used: false,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    if (!otpRecord) {
      return res.status(400).json({ error: "Invalid or expired OTP" });
    }

    // Check if OTP is expired
    if (new Date() > otpRecord.expiresAt) {
      return res.status(400).json({ error: "OTP has expired" });
    }

    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update user password
    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword },
    });

    // Mark OTP as used
    await prisma.oTP.update({
      where: { id: otpRecord.id },
      data: { used: true },
    });

    res.json({
      message: "Password reset successfully",
    });
  } catch (error) {
    console.error("Error resetting password:", error);
    res.status(500).json({ error: "Failed to reset password" });
  }
};

// Resend OTP
export const resendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      // Don't reveal if user exists or not for security
      return res.json({
        message: "If an account exists with this email, an OTP has been sent",
      });
    }

    // Generate new OTP
    const otp = generateOTP();
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 10);

    // Delete any existing unused OTPs for this email
    await prisma.oTP.deleteMany({
      where: {
        email,
        type: "FORGOT_PASSWORD",
        used: false,
      },
    });

    // Create new OTP
    await prisma.oTP.create({
      data: {
        email,
        otp,
        type: "FORGOT_PASSWORD",
        expiresAt,
      },
    });

    // In production, send OTP via email/SMS
    console.log(`Resent OTP for ${email}: ${otp} (expires in 10 minutes)`);

    res.json({
      message: "OTP resent successfully",
      // Remove this in production - only for development
      otp: process.env.NODE_ENV === "development" ? otp : undefined,
      expiresIn: "10 minutes",
    });
  } catch (error) {
    console.error("Error resending OTP:", error);
    res.status(500).json({ error: "Failed to resend OTP" });
  }
};

