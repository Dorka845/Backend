import { db } from "../../film.ts";

export interface IUser {
    id: number | null;
    name: string;
    email: string;
    password: string | null;
    role: "admin" | "user";
    avatar: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
}

export class User {
    private _id: number | null;
    private _name: string;
    private _email: string;
    private _password: string | null;
    private _role: "admin" | "user";
    private _avatar: string | null;
    private _createdAt: Date | null;
    private _updatedAt: Date | null;

    constructor(data: Partial<IUser> = {}) {
        this._id = data.id ?? null;
        this._name = data.name ?? "";
        this._email = data.email ?? "";
        this._password = data.password ?? null;
        this._role = data.role ?? "user";
        this._avatar = data.avatar ?? null;
        this._createdAt = data.createdAt ?? null;
        this._updatedAt = data.updatedAt ?? null;
    }

    get id() { return this._id; }
    get name() { return this._name; }
    get email() { return this._email; }
    get role() { return this._role; }
    get avatar() { return this._avatar; }
    get createdAt() { return this._createdAt; }
    get updatedAt() { return this._updatedAt; }

    set name(value: string) { this._name = value; }
    set email(value: string) { this._email = value; }
    set password(value: string) { this._password = value; }
    set role(value: "admin" | "user") { this._role = value; }
    set avatar(value: string | null) { this._avatar = value; }

    // A jelszó soha nem kerül bele a válaszba
    toJSON(): Partial<IUser> {
        return {
            id: this._id,
            name: this._name,
            email: this._email,
            role: this._role,
            avatar: this._avatar,
            createdAt: this._createdAt,
            updatedAt: this._updatedAt
        };
    }

    // Felhasználó betöltése id alapján; false, ha nincs ilyen
    async load(id: number): Promise<boolean> {
        const [rows]: any = await db.query("SELECT * FROM users WHERE id = ?", [id]);
        if (rows.length == 0) return false;
        const u = rows[0];
        this._id = u.id;
        this._name = u.name;
        this._email = u.email;
        this._role = u.role;
        this._avatar = u.avatar;
        this._createdAt = u.createdAt;
        this._updatedAt = u.updatedAt;
        return true;
    }

    // Új felhasználó mentése; a jelszót az adatbázis jelszo_hash függvénye titkosítja
    async add(): Promise<void> {
        try {
            const [result]: any = await db.query(
                "INSERT INTO users (name, email, password, avatar) VALUES (?, ?, jelszo_hash(?), ?)",
                [this._name, this._email, this._password, this._avatar]
            );
            await this.load(result.insertId);
        } catch (error: any) {
            if (error.code === "ER_DUP_ENTRY") throw new Error("EMAIL_ALREADY_EXISTS");
            throw error;
        }
    }
}
