
import express from "express";

import {
    AddProduct,
    GetAllProducts,
    GetSingleProduct,
    UpdateProduct,
    DeleteProduct
} from "../controllers/ProductController.js";

import AuthMiddleware from "../middleware/AuthMiddleware.js";

const router = express.Router();

// Public Routes
router.get("/", GetAllProducts);
router.get("/:id", GetSingleProduct);

// Protected Routes
router.post("/", AuthMiddleware, AddProduct);
router.put("/update/:id", AuthMiddleware, UpdateProduct);
router.delete("/delete/:id", AuthMiddleware, DeleteProduct);

export default router;
