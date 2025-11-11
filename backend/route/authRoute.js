import express from "express"
import { login, logout, Signup } from "../controller/authController.js"


const authRouter = express.Router()

authRouter.post("/signup",Signup)
authRouter.post("/login",login)
authRouter.get("/logout",logout)

export default authRouter