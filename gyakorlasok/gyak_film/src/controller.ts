import type { Request, Response } from "express";
import { FilmManager } from "./film.ts";

const manager = new FilmManager();
const mezok = ["cim", "rendezo", "megjelenesEve", "jegyAr", "szabadHelyek", "poszter"];

export const getAll = async (_req: Request, res: Response) => {
    res.send(await manager.getAll());
}

export const getOne = async (req: Request, res: Response) => {
    const film = await manager.getOne(Number(req.params.id));
    if(!film){
        res.status(404).send("Nincs ilyen film");
        return;
    }
    res.send(film);
}

export const deleteMovie = async (req: Request, res: Response) => {
    if(!(await manager.delete(Number(req.params.id)))){
        res.status(404).send("Nincs ilyen film");
        return;
    }
    res.status(204).send();
}

export const createMovie = async(req: Request, res: Response) => {
    if(!validalas(req.body) || !mezok.every(m => m in req.body)) {
        res.status(400).send("Hibas adatok");
        return;
    }

    const id = await manager.create(req.body);
    res.status(201).send({id});
}

const validalas = (data:any) =>{
    if(!data || Object.keys(data).length === 0) return false;

    return Object.keys(data).every(key => {const adat = data[key];
        if(key == "cim" || key == "rendezo" || key == "poszter") return typeof adat === "string" && adat.trim() !== "";


        if(key == "megjelenesEve" || key == "jegyAr" || key == "szabadHelyek") return typeof adat === "number" && adat >= 0;

        return false;
    })
}