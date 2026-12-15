import mysql from "mysql2/promise";

export const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "jelszo",
    database: "cafe_db",
    allowPublicKeyRetrieval: true
});

export const secret = "titkoskulcs";