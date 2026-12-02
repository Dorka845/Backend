import express from "express"
import {getAllMovies, getOneMovie, createMovie, deleteMovie} from "./controllerls.ts"

const app = express();
app.use(express.json());

app.get("/api/movies", getAllMovies)
app.get("/api/movies/:id", getOneMovie)
app.delete("/api/movies/:id", deleteMovie)
app.post("/api/movies", createMovie)

app.listen(3000, ()=> console.log("Fut a szerver"));