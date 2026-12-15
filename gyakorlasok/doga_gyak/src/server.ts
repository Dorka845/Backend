import express from "express"
import type { Request, Response, NextFunction } from "express";
import {} from "./controllers"
import {} from "./auth"

const app = express();
app.use(express.json());

app.get("", )
app.get("", )
app.post("", )
app.patch("", )
app.delete("", )
app.post("", )

app.use((_err:Error, _req:Request, res:Response,  _next:NextFunction) => {
    res.status(400).send({message:"nem megfelelo"})
})

app.listen(3000, ()=>console.log("Fut a szerver"))