import type {Request, Response} from "express"
import jwt from "jsonwebtoken"
import { ItemManager } from "./item"
import {secret} from "./config"

const manager = new ItemManager()
const kotelezo = ["name", "description", "price", "stock"];

export const login = async (req:Request, res:Response)=>{
    const uid = await manager.login(req.body?.email, req.body?.password)
    if(uid == -1){
        res.status(401).send({message: "hibas"})
        return
    }
    res.status(200).send({token:jwt.sign({uid}, secret, {expiresIn: "2h"})})
}

export const getAllItems = async (_req:Request, res:Response) =>{
    res.send(await manager.getAllItems())
}

export const getOneItems = async (req:Request, res:Response) =>{
    const item = await manager.getOneItem(Number(req.params.id))
    if(!item){
        res.status(404).send({message: "nem letezik"})
        return
    }

    res.send(item)
}

export const createItem = async (req:Request, res:Response) =>{
    if(!validalas(req.body) || !kotelezo.every(m => m in req.body)){
        res.status(400).send({ message: "Az adatok nem megfelelőek!" });
        return;
    }
    const id = await manager.createItem(req.body)
    res.status(201).send({id})
}

export const updateItem = async (req:Request, res:Response) =>{
    if(!validalas(req.body)){
        res.status(400).send({ message: "Az adatok nem megfelelőek!" });
        return;
    }
    const item = await manager.getOneItem(Number(req.params.id))
    if(!item){
        res.status(404).send({message: "nem letezik"})
        return
    }

    await manager.updateItem(req.body, Number(req.params.id))
    res.status(200).send({ message: "Sikeres módosítás" });
}

export const deleteItem = async (req:Request, res:Response) =>{
    if(!(await manager.deleteItem(Number(req.params.id)))){
        res.status(404).send({ message: "A termék nem létezik" });
        return;
    }
    res.status(204).send
}

const szabalyok: Record<string, (x:any) => boolean> ={
    name: x => typeof x == "string" && x != "",
    description: x => typeof x == "string" && x != "",
    image_url: x => x === null || typeof x == "string",
    price: x => Number.isInteger(x),
    stock: x => Number.isInteger(x)
}

const validalas = (data:any)=>
    !!data && Object.keys(data).length > 0 &&
    Object.keys(data).every(key => szabalyok[key]?.(data[key]))