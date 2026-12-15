import {db} from "./config"

export interface IItem {
    id: number,
    name: string,
    description: string,
    price: number,
    stock: number,
    image_url: string | null
}

export class ItemManager{
    async login(email: string, password:string){
        const [rows]:any = await db.query("SELECT Login_User(?, ?) AS uid", [email, password])
        return rows[0].uid
    }

    async getAllItems() {
        const [rows] = await db.query("SELECT * FROM items")
        return rows
    }

    async getOneItem(id:number){
        const [rows]:any = await db.query("SELECT * FROM items WHERE id = ?", [id])
        return rows[0]
    }

    async createItem(data:Partial<IItem>){
        const [result]:any = await db.query("INSERT INTO items SET ?", [data])
        return result.insertId
    }

    async updateItem(data:Partial<IItem>, id:number){
        await db.query("UPDATER items SET ? WHERE id = ?", [data, id])
    }

    async deleteItem(id:number) {
        const [result]:any = await db.query("DELETE * FROM items WHERE id = ?", [id])
        return result.affectedRows> 0    
    }
}