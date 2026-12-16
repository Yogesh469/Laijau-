
import express from "express";

import { LoginUser, LogoutUser, RegisterUser, VerifyToken, VerifyEmail} from "../controllers/AuthController.js";

import {   GetProfile, UpdateProfile} from "../controllers/UserController.js";

import AuthMiddleware from "../middleware/AuthMiddleware.js";

const authrouter = express.Router();

// Authentication routes
authrouter.post("/register", RegisterUser);
authrouter.post("/login", LoginUser);
authrouter.get("/verify", VerifyToken);
authrouter.post("/verify-email", VerifyEmail);
authrouter.post("/logout", LogoutUser);

// Protected profile routes
authrouter.get("/profile", AuthMiddleware, GetProfile);
authrouter.put("/profile", AuthMiddleware, UpdateProfile);

export default authrouter;
