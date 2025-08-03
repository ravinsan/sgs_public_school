import express from "express";
import UserRoute from "./route/user.js";
import RoleRoute from "./route/role.js";
import MenuRoute from "./route/menu.js";
import AuthRoute from "./route/login.js";
import PermissionRoute from "./route/permission.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true })); //accept request from x-www-form-urlencoded
app.use(express.static('uploads')); //public folder

app.use('/api/v1', AuthRoute);
app.use('/api/v1', UserRoute);
app.use('/api/v1', RoleRoute);
app.use("/api/v1", MenuRoute);
app.use("/api/v1", PermissionRoute);

export default app;