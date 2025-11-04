import jwt from "jsonwebtoken";

function getAdminSecret() {
  return process.env.ADMIN_JWT_SECRET || "dev_admin_secret_change_me";
}

export function signAdminJwt(payload, options = {}) {
  const secret = getAdminSecret();
  const expiresIn = options.expiresIn || "12h";
  return jwt.sign(payload, secret, { expiresIn });
}

export function verifyAdminJwt(token) {
  const secret = getAdminSecret();
  return jwt.verify(token, secret);
}

export function authenticateAdminToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "No token provided" });
  const token = authHeader.split(" ")[1];
  try {
    const decoded = verifyAdminJwt(token);
    req.admin = { email: decoded.email };
    next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid admin token" });
  }
}





