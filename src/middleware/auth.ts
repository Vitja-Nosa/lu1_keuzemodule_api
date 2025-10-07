import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    if (!req.headers.authorization) {
        return res.status(401).json({ message: "Unauthorized request" })
    }
    const token = (req.headers.authorization as string)?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Malformed token" });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string);

        (req as any).student = decoded;
        next();
    } catch (err) {
        return res.status(403).json({ message: "Invalid or expired token" });
    }
};