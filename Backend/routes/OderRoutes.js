
import express from "express";

import AuthMiddleware from "../middleware/AuthMiddleware.js";

import {
    PlaceOrder,
    GetMyOrders,
    GetSingleOrder
} from "../controllers/OrderController.js";

const OrderRouter = express.Router();

// All order routes require authentication
OrderRouter.use(AuthMiddleware);

// Place a new order
OrderRouter.post("/", PlaceOrder);

// Get customer's order history
OrderRouter.get("/", GetMyOrders);

// Get single order details
OrderRouter.get("/:orderId", GetSingleOrder);

export default OrderRouter;
