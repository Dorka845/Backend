import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import "dotenv/config";
import { db } from "../../film.ts";

const szoveg = (x: any) => typeof x == "string" && x.trim() != "";

// POST /api/login
export const signIn = async (req: Request, res: Response) => {
    const { email, password } = req.body ?? {};
    if (!szoveg(email) || !szoveg(password)) {
        res.status(400).json({ message: "Email és jelszó kötelező!" });
        return;
    }

    const [rows]: any = await db.query("SELECT login(?, ?) AS id", [email, password]);
    if (rows[0].id === -1) {
        res.status(401).json({ message: "Hibás email vagy jelszó!" });
        return;
    }

    const token = jwt.sign({ id: rows[0].id }, process.env.JWT_SECRET as string, { expiresIn: "2h" });
    res.json({ message: "Sikeres bejelentkezés", token });
}

// POST /api/signup
export const signUp = async (req: Request, res: Response) => {
    const { name, email, password } = req.body ?? {};
    if (!szoveg(name) || !szoveg(email) || !szoveg(password)) {
        res.status(400).json({ message: "Név, email és jelszó kötelező!" });
        return;
    }

    try {
        const [result]: any = await db.query(
            "INSERT INTO users (name, email, password) VALUES (?, ?, jelszo_hash(?))",
            [name, email, password]
        );
        res.status(201).json({ id: result.insertId, name, email });
    } catch (error: any) {
        if (error.code == "ER_DUP_ENTRY") {
            res.status(400).json({ message: "Ez az email már foglalt!" });
            return;
        }
        res.status(500).json({ message: "Szerverhiba" });
    }
}

// GET /api/user
export const userData = async (req: any, res: Response) => {
    const [rows]: any = await db.query(
        "SELECT id, name, email, role, avatar, createdAt, updatedAt FROM users WHERE id = ?",
        [req.user.id]
    );
    if (rows.length == 0) {
        res.status(404).json({ message: "A felhasználó nem létezik!" });
        return;
    }
    res.json(rows[0]);
}