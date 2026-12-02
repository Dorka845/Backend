import mysql from "mysql2/promise";

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "jelszo",
    database: "filmek"
})

export interface IFilm{
    id: number;
    cim: string;
    rendezo: string;
    megjelenesEve: number;
    jegyAr: number;
    szabadHelyek: number;
    poszter: string;
}

export class FilmManager{
    async getAll(){
        const [rows] = await db.query("SELECT * FROM filmek");
        return rows;
    }

    async getOne(id: number){
        const [rows]: any = await db.query("SELECT * FROM filmek WHERE id = ?", [id]);
        return rows[0];
    }

    async create(data:Partial<IFilm>){
        const [result]: any = await db.query("INSERT INTO filmek SET ?", [data]);
        return result.insertId;
    }

    async delete(id:number){
        const [result]: any = await db.query("DELETE FROM filmek WHERE id = ?", [id]);
        return result.affectedRows > 0;
    }
}