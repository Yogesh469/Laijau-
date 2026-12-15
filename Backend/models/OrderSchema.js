
import mongoose from "mongoose";

// Ordered product details
const OrderItemSchema = new mongoose.Schema(
    {
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true
        },

        vendor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        name: {
            type: String,
            required: true
        },

        image: {
            type: String,
            default: ""
        },

        quantity: {
            type: Number,
            required: true,
            min: 1
        },

        price: {
            type: Number,
            required: true,
            min: 0
        },

        total: {
            type: Number,
            required: true,
            min: 0
        }
    },
    { _id: false }
);

// Delivery address snapshot
const DeliveryAddressSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: true,
            trim: true
        },

        phone: {
            type: String,
            required: true,
            trim: true
        },

        province: {
            type: String,
            required: true
        },

        district: {
            type: String,
            required: true
        },

        city: {
            type: String,
            required: true
        },

        street: {
            type: String,
            required: true
        },

        landmark: {
            type: String,
            default: ""
        }
    },
    { _id: false }
);

// Main Order Schema
const OrderSchema = new mongoose.Schema(
    {
        customer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        items: {
            type: [OrderItemSchema],
            required: true,
            validate: {
                validator: (items) => items.length > 0,
                message: "Order must contain at least one product"
            }
        },

        deliveryAddress: {
            type: DeliveryAddressSchema,
            required: true
        },

        subtotal: {
            type: Number,
            required: true,
            min: 0
        },

        deliveryFee: {
            type: Number,
            required: true,
            default: 0,
            min: 0
        },

        totalAmount: {
            type: Number,
            required: true,
            min: 0
        },

        paymentMethod: {
            type: String,
            enum: ["cod", "khalti"],
            required: true
        },

        paymentStatus: {
            type: String,
            enum: ["pending", "paid", "failed", "refunded"],
            default: "pending"
        },

        orderStatus: {
            type: String,
            enum: [
                "pending",
                "confirmed",
                "processing",
                "out_for_delivery",
                "delivered",
                "cancelled"
            ],
            default: "pending"
        },

        paymentReference: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

// Indexes for faster order queries
OrderSchema.index({ customer: 1, createdAt: -1 });
OrderSchema.index({ "items.vendor": 1, orderStatus: 1 }); // used to filter the order on the basis of the order status

const Order = mongoose.model("Order", OrderSchema);

export default Order;
