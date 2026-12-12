import express from "express";
import { LoginUser, LogoutUser, RegisterUser, VerifyToken } from "../controllers/AuthController.js";
import { GetProfile, UpdateProfile } from "../controllers/UserController.js";
import AuthMiddleware from "../middleware/AuthMiddleware.js";

const authrouter = express.Router()
authrouter.post("/register", RegisterUser)
authrouter.post("/login", LoginUser)
authrouter.get("/verify", VerifyToken)
authrouter.post("/logout", LogoutUser)
// Protected profile routes
authrouter.get("/profile", AuthMiddleware, GetProfile);
authrouter.put("/profile", AuthMiddleware, UpdateProfile);


export default authrouter