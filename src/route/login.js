import { Router } from "express";
import { login } from "../controllers/loginController.js";

const Route = Router();

/* Login */ 
Route.post("/login", login);

export default Route;