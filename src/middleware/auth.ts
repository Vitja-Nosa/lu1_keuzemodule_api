import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { IAuthRequest } from "../interfaces/IAuthRequest";

export const authMiddleware = (req: IAuthRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers.get("authorization");
    if (!authHeader) return res.status(401).json({ message: "No token provided" });

    const token = authHeader.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Malformed token" });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string);

        req.student = decoded as { id: string; };
        next();
    } catch (err) {
        return res.status(403).json({ message: "Invalid or expired token" });
    }
};