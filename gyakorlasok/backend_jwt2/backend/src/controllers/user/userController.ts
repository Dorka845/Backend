import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import "dotenv/config";
import { db } from "../../film.ts";
import { User } from "./user.ts";

const nemUresSzoveg = (x: any) => typeof x == "string" && x.trim() != "";

// POST /api/login   body: { "email": "...", "password": "..." }
export const signIn = async (req: Request, res: Response) => {
    const { email, password } = req.body ?? {};
    if (!nemUresSzoveg(email) || !nemUresSzoveg(password)) {
        res.status(400).json({ message: "Email és jelszó kötelező!" });
        return;
    }

    const [rows]: any = await db.query("SELECT login(?, ?) AS id", [email, password]);
    const id = rows[0].id;
    if (id === -1) {
        res.status(401).json({ message: "Hibás email vagy jelszó!" });
        return;
    }

    const token = jwt.sign({ id }, process.env.JWT_SECRET as string, { expiresIn: "2h" });
    res.status(200).json({ message: "Sikeres bejelentkezés", token });
}

// POST /api/signup   body: { "name": "...", "email": "...", "password": "..." }
export const signUp = async (req: Request, res: Response) => {
    const { name, email, password } = req.body ?? {};
    if (!nemUresSzoveg(name) || !nemUresSzoveg(email) || !nemUresSzoveg(password)) {
        res.status(400).json({ message: "Név, email és jelszó kötelező!" });
        return;
    }

    try {
        const user = new User({ name, email, password });
        await user.add();
        res.status(201).json(user);
    } catch (error: any) {
        if (error.message === "EMAIL_ALREADY_EXISTS") {
            res.status(400).json({ message: "Ez az email már foglalt!" });
            return;
        }
        console.log("Regisztrációs hiba:", error);
        res.status(500).json({ message: "Szerverhiba" });
    }
}

// GET /api/user   (csak tokennel) a bejelentkezett felhasználó adatai
export const userData = async (req: any, res: Response) => {
    const user = new User();
    if (!(await user.load(req.user.id))) {
        res.status(404).json({ message: "A felhasználó nem létezik!" });
        return;
    }
    res.json(user);
}
