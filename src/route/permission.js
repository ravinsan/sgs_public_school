import Router from "express";
import { AuthMiddleware } from "../middleware/AuthMiddleware.js";
import { destroy, index, store, update, view } from "../controllers/permissionController.js";

const Route = Router();

/* Start Authmiddleware scope */
Route.use(AuthMiddleware)

/* Permission */
Route.get("/permission", index); 
Route.post("/permission", store);
Route.get("/permission/:id", view);
Route.put("/permission/:id", update);
Route.delete("/permission/:id", destroy);

export default Route;