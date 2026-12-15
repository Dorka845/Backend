import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { secret } from "./config.ts";

export const authenticator = (req: Request, res: Response, next: NextFunction) => {
    const bearer = req.headers.authorization?.split(" ")[1]
    const token = (req.headers["x-access-token"] as string) ?? bearer ?? ""

    try{
        jwt.verify(token,secret)
        next()
    } catch{
        res.status(401).send({ message: "Azonosítás nem sikerült" });
    }
}