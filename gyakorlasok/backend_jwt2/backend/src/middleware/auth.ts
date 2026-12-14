import jwt from "jsonwebtoken";
import type { Response, NextFunction } from "express";
import "dotenv/config";

// A tokent az "x-access-token" fejlécben várja.
// Ha érvényes, a benne lévő adatot (id) a req.user-be teszi.
export const authenticate = (req: any, res: Response, next: NextFunction) => {
    const token = req.headers?.["x-access-token"] as string;
    if (!token) {
        res.status(401).json({ message: "Nincs token!" });
        return;
    }
    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET as string) as { id: number };
        next();
    } catch {
        res.status(401).json({ message: "Érvénytelen token!" });
    }
}

export default authenticate
