import jwt from "jsonwebtoken";

function getJwtSecret() {
  return process.env.JWT_SECRET || "dev_secret_change_me";
}

export function signJwt(payload, options = {}) {
  const secret = getJwtSecret();
  const expiresIn = options.expiresIn || "30d";
  return jwt.sign(payload, secret, { expiresIn });
}

export function verifyJwt(token) {
  const secret = getJwtSecret();
  return jwt.verify(token, secret);
}

export function authenticateMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "No token provided" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = verifyJwt(token);
    req.userId = decoded.id;
    next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid token" });
  }
}

export function authenticateAdminMiddleware(req, res, next) {
  // Placeholder for role checks; currently same as authenticate
  return authenticateMiddleware(req, res, next);
}






