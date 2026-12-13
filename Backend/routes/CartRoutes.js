
import express from "express";

import AuthMiddleware from "../middleware/AuthMiddleware.js";

import {   AddToCart,   GetCart,   UpdateCartQuantity,   RemoveFromCart} from "../controllers/CartController.js";

const CartRouter = express.Router();

// All cart routes require authentication
CartRouter.use(AuthMiddleware);

// Get customer's cart
CartRouter.get("/", GetCart);

// Add product to cart
CartRouter.post("/", AddToCart);

// Update product quantity
CartRouter.put("/", UpdateCartQuantity);

// Remove product from cart
CartRouter.delete("/:productId", RemoveFromCart);

export default CartRouter;
