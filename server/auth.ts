import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "frmx-secret-key-change-in-production";

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    role: "admin" | "farmer" | "buyer";
  };
}

export function authRequired(role?: string) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No authorization token" });
    }

    const token = authHeader.substring(7);

    try {
      const payload = jwt.verify(token, JWT_SECRET) as {
        id: string;
        role: string;
      };

      // Check role if specified
      if (role && payload.role !== role) {
        return res.status(403).json({ message: "Insufficient permissions" });
      }

      req.user = {
        id: payload.id,
        role: payload.role as "admin" | "farmer" | "buyer",
      };

      next();
    } catch (error) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }
  };
}

export function generateToken(userId: string, role: string): string {
  return jwt.sign(
    { id: userId, role },
    JWT_SECRET,
    { expiresIn: "24h" }
  );
}

export function getTokenExpiry(): number {
  return Date.now() + 24 * 60 * 60 * 1000;
}
