
import mongoose from "mongoose"

import Order from "../models/OrderSchema.js"
import Cart from "../models/CartSchema.js"
import Product from "../models/ProductSchema.js"

// Temporary delivery fee (NPR)
// We will configure delivery charges later.
const DELIVERY_FEE = 0;

// 1. PLACE ORDER


export const PlaceOrder = async (req, res) => {

    const session = await mongoose.startSession();

    try {

        const { deliveryAddress, paymentMethod } = req.body;

        // Validate payment method
        if (!["cod", "khalti"].includes(paymentMethod)) {
            return res.status(400).json({
                success: false,
                message: "Invalid payment method."
            });
        }

        // Validate delivery address
        if (!deliveryAddress) {
            return res.status(400).json({
                success: false,
                message: "Delivery address is required."
            });
        }

        let createdOrder;

        await session.withTransaction(async () => {

            // Find customer's cart
            const cart = await Cart.findOne({
                user: req.user.id
            })
                .populate("items.product")
                .session(session);

            // Check cart
            if (!cart || cart.items.length === 0) {
                throw new Error("Your cart is empty.");
            }

            let subtotal = 0;
            const orderItems = [];

            // Validate products and prepare order items
            for (const item of cart.items) {

                const product = item.product;

                if (!product) {
                    throw new Error("One of the products no longer exists.");
                }

                // Check product availability
                if (!product.isAvailable) {
                    throw new Error(`${product.name} is currently unavailable.`);
                }

                // Calculate actual selling price
                const price =
                    product.discountPrice !== null &&
                        product.discountPrice !== undefined &&
                        product.discountPrice < product.price
                        ? product.discountPrice
                        : product.price;

                // Reduce stock safely
                const stockUpdate = await Product.updateOne(
                    {
                        _id: product._id,
                        stock: { $gte: item.quantity },
                        isAvailable: true
                    },
                    {
                        $inc: {
                            stock: -item.quantity
                        }
                    },
                    { session }
                );

                // Check stock update
                if (stockUpdate.matchedCount === 0) {
                    throw new Error(
                        `Insufficient stock for ${product.name}.`
                    );
                }

                // Calculate item total
                const itemTotal = price * item.quantity;

                subtotal += itemTotal;

                // Save product snapshot
                orderItems.push({
                    product: product._id,
                    vendor: product.vendor,
                    name: product.name,
                    image: product.images?.[0] || "",
                    quantity: item.quantity,
                    price,
                    total: itemTotal
                });

            }

            // Calculate final amount
            const totalAmount = subtotal + DELIVERY_FEE;

            // Create order
            const orders = await Order.create(
                [
                    {
                        customer: req.user.id,
                        items: orderItems,
                        deliveryAddress,
                        subtotal,
                        deliveryFee: DELIVERY_FEE,
                        totalAmount,
                        paymentMethod,
                        paymentStatus: "pending",
                        orderStatus: "pending"
                    }
                ],
                { session }
            );

            createdOrder = orders[0];

            // Clear customer's cart
            await Cart.updateOne(
                {
                    user: req.user.id
                },
                {
                    $set: {
                        items: []
                    }
                },
                { session }
            );

        });

        return res.status(201).json({
            success: true,
            message: "Order placed successfully!",
            order: createdOrder
        });

    } catch (error) {

        console.error("Place Order Error:", error);

        return res.status(400).json({
            success: false,
            message: error.message || "Failed to place order."
        });

    } finally {

        await session.endSession();

    }
};



// 2. GET CUSTOMER ORDERS


export const GetMyOrders = async (req, res) => {

    try {

        const orders = await Order.find({
            customer: req.user.id
        })
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: orders.length,
            orders
        });

    } catch (error) {

        console.error("Get My Orders Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch your orders."
        });

    }

};



// 3. GET SINGLE ORDER


export const GetSingleOrder = async (req, res) => {

    try {

        const { orderId } = req.params;

        // Validate MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(orderId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order ID."
            });
        }

        // Find order belonging to logged-in customer
        const order = await Order.findOne({
            _id: orderId,
            customer: req.user.id
        });

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found."
            });
        }

        return res.status(200).json({
            success: true,
            order
        });

    } catch (error) {

        console.error("Get Single Order Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch order."
        });

    }

};


// Cancel customer's order
export const CancelOrder = async (req, res) => {
    const session = await mongoose.startSession();

    try {
        const { orderId } = req.params;

        if (!mongoose.isValidObjectId(orderId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order ID"
            });
        }

        let cancelledOrder;

        await session.withTransaction(async () => {

            // Find order belonging to logged-in customer
            const order = await Order.findOne({
                _id: orderId,
                customer: req.user.id
            }).session(session);

            if (!order) {
                const error = new Error("Order not found");
                error.statusCode = 404;
                throw error;
            }

            // Only pending orders can be cancelled
            if (order.orderStatus !== "pending") {
                const error = new Error(
                    "Only pending orders can be cancelled"
                );
                error.statusCode = 400;
                throw error;
            }

            // Update order status only if it is still pending
            cancelledOrder = await Order.findOneAndUpdate(
                {
                    _id: orderId,
                    customer: req.user.id,
                    orderStatus: "pending"
                },
                {
                    $set: { orderStatus: "cancelled" }
                },
                {
                    new: true,
                    session
                }
            );

            if (!cancelledOrder) {
                const error = new Error(
                    "Order cannot be cancelled"
                );
                error.statusCode = 400;
                throw error;
            }

            
            // Restore product stock
            for (const item of order.items) {
                const stockUpdate = await Product.updateOne(
                    { _id: item.product },
                    {
                        $inc: { stock: item.quantity }
                    },
                    { session }
                );

                if (stockUpdate.matchedCount === 0) {
                    throw new Error(`Product ${item.name} was not found.`);
                }
            }
        });

        return res.status(200).json({
            success: true,
            message: "Order cancelled successfully",
            order: cancelledOrder
        });

    } catch (error) {
        console.error("Cancel Order Error:", error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : "Failed to cancel order"
        });

    } finally {
        await session.endSession();
    }
};
