import express from "express";
import { createMovie, deleteMovie, getAllMovies, getOneMovie, updateMovie } from "./controller.ts";
import { signIn, signUp, userData } from "./controllers/user/userController.ts";
import authenticate from "./middleware/auth.ts";

const app = express()
app.use(express.json())

// Felhasználók
app.post("/api/login", signIn);
app.post("/api/signup", signUp);
app.get("/api/user", authenticate, userData);

// Filmek (a módosító műveletekhez token kell)
app.get("/api/movies", getAllMovies);
app.get("/api/movies/:id", getOneMovie);
app.post("/api/movies", authenticate, createMovie);
app.put("/api/movies/:id", authenticate, updateMovie);
app.delete("/api/movies/:id", authenticate, deleteMovie);


app.listen(3000, () => console.log("Fut a szerver"));
