import {Router} from "express";
import { AuthMiddleware } from "../middleware/AuthMiddleware.js";
import { index, store, show, update, destroy, statusChange, passwordChange } from "../controllers/userController.js";
import { ValidationMiddleware } from "../middleware/ValidationMiddleware.js";
import { userUpdateValidation, userValidation } from "../validation/userValidation.js";
const Route = Router();

/* Start Authmiddleware scope */
Route.use(AuthMiddleware);

/* Get User */
Route.get("/users", index);
Route.post('/users', ValidationMiddleware(userValidation), store);
Route.get('/users/:id', show);
Route.put('/users/:id', ValidationMiddleware(userUpdateValidation), update);
Route.delete('/users/:id', destroy);
Route.put('/users/:id/status-change', statusChange);
Route.put("/users/password-change/:id", passwordChange);

/* End Authmiddleware scope */ 
export default Route;