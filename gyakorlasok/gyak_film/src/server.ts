import express from "express";
import { deleteMovie, getAll, getOne, createMovie } from "./controller.ts";

const app = express();
app.use(express.json());

app.get("/api/movies", getAll);
app.get("/api/movies/:id", getOne);
app.delete("/api/movies/:id", deleteMovie);
app.post("/api/movies", createMovie);

app.listen(3000, () => console.log("Fut a szerver"));