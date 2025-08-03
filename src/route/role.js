import { Router } from "express";
import { destroy, index, show, statusChange, store, update } from "../controllers/roleController.js";
import { roleValidation, roleUpdateValidation } from "../validation/roleValidation.js";
import { ValidationMiddleware } from "../middleware/ValidationMiddleware.js";
import { AuthMiddleware } from "../middleware/AuthMiddleware.js";

const Route = Router();

/* Start Authmiddleware scope */
Route.use(AuthMiddleware);

/* Route */
Route.get("/roles", index);
Route.post('/roles', ValidationMiddleware(roleValidation), store);
Route.get('/roles/:id', show);
Route.put('/roles/:id', ValidationMiddleware(roleUpdateValidation), update);
Route.delete('/roles/:id', destroy);
Route.put('/roles/:id/status-change', statusChange); 

export default Route;