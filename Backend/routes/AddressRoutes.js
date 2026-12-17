
import express from "express";

import AuthMiddleware from "../middleware/AuthMiddleware.js";

import {
    GetAddresses,
    AddAddress,
    UpdateAddress,
    DeleteAddress,
    SetDefaultAddress
} from "../controllers/AddressController.js";

const AddressRouter = express.Router();

// Protect all address routes
AddressRouter.use(AuthMiddleware);

// Get all addresses
AddressRouter.get("/", GetAddresses);

// Add new address
AddressRouter.post("/", AddAddress);

// Update address
AddressRouter.put("/:addressId", UpdateAddress);

// Delete address
AddressRouter.delete("/:addressId", DeleteAddress);

// Set default address
AddressRouter.put("/default/:addressId", SetDefaultAddress);

export default AddressRouter;
