import express from "express";
import {logout} from "../controllers/user.controller.js";
import {login, register} from "../controllers/user.controller.js";


const userRouter=express.Router();

userRouter.post("/auth/register",register);
userRouter.post("/auth/login",login);
userRouter.get("/auth/logout",logout)

export default userRouter;