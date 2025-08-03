import { Router } from "express";
import { AuthMiddleware } from "../middleware/AuthMiddleware.js";
import { destroy, index, show, store, update } from "../controllers/menuController.js";
import { ValidationMiddleware } from "../middleware/ValidationMiddleware.js";
import { menuValidation } from "../validation/menuValidation.js";

const Route = Router();
Route.use(AuthMiddleware);

/* Route */
Route.get("/menu", index);
Route.post('/menu', ValidationMiddleware(menuValidation), store);
Route.get('/menu/:id', show);
Route.put('/menu/:id', ValidationMiddleware(menuValidation), update);
Route.delete('/menu/:id', destroy);

export default Route;