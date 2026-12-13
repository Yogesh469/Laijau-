
import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        price: {
            type: Number,
            required: true,
            min: 0
        },

        discountPrice: {
            type: Number,
            default: null
        },

        category: {
            type: String,
            required: true,
            enum: [
                "Groceries",
                "Electronics",
                "Fashion",
                "Beauty",
                "Household"
            ]
        },

        brand: {
            type: String,
            default: ""
        },

        images: [{
            type: String
        }],

        stock: {
            type: Number,
            required: true,
            default: 0,
            min: 0
        },

        vendor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        isAvailable: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

const Product = mongoose.model("Product", ProductSchema);

export default Product;
