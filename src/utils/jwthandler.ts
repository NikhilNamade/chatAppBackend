import { Request,Response,NextFunction } from "express";
import jwt from "jsonwebtoken";
const JWT_SECRET = process.env.JWT_SECRET!;
declare module "express-serve-static-core" {
  interface Request {
    userId?: string;
  }
}
export const generateToken = (userId: string) => {
    return jwt.sign({ id: userId }, JWT_SECRET, {
        expiresIn: "7d",
    });
};

export const verifyToken = (token: string) => {
    return jwt.verify(token, JWT_SECRET) as { id: string };
};

interface JwtPayload {
    id: string;
}

export const authMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({ message: "Authorization header missing" });
        }

        // Expected format: Bearer <token>
        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({ message: "Token missing" });
        }

        const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

        req.userId = decoded.id; // 🔥 Attach userId to request

        next();
    } catch (error) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}