import type {Request, Response} from "express"
import { FilmManager } from "./film.ts"

const manager = new FilmManager();
const mezok = ["cim", "rendezo", "megjelenesEve", "jegyAr", "szabadHelyek", "poszter"];

export const getAllMovies = async (_req: Request, res: Response) => {
    res.send(await manager.getAll())
}

export const getOneMovie = async (req: Request, res: Response) => {
    const film = await manager.getOne(Number(req.params.id))
    if(!film){
        res.status(404).send("")
        return
    }
    res.send(film)
}

export const createMovie = async (req: Request, res: Response) => {
    if(!validalas(req.body) || !mezok.every(m => m in req.body)){
        res.status(404).send("")
        return
    }

    const id = await manager.createMovie(req.body);
    res.status(201).send({id})
}

export const deleteMovie = async (req: Request, res: Response) => {
    if(!await manager.deleteMovie(Number(req.params.id))){
        res.status(404).send("")
        return
    }
    res.status(204).send()
}

const validalas = (data:any) => {
    return Object.keys(data).every(key => {
        const adat = data[key]

        if(key == "cim" || key == "rendezo" || key == "poszter")
            return typeof adat == "string" && adat != "" 

        if(key == "megjelenesEve" || key == "jegyAr" || key == "szabadHelyek")
            return typeof adat == "number" && adat >= 0 

        return false;
    })
}