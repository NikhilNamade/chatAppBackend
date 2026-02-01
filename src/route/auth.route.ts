import { Router } from "express";
import { Login_User, Register_User } from "../controller/auth.controller";

const route  = Router();

route.post("/register",Register_User)
route.post("/login", Login_User);

export default route;