import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";

import {
    ArrowLeft,
    Package,
    Truck,
    CheckCircle2,
    Clock,
    XCircle,
    MapPin,
    CreditCard,
    CalendarDays,
    ShoppingBag,
    RefreshCw,
    Phone,
    User
} from "lucide-react";

import {
    GetSingleOrder,
    CancelOrder
} from "../../Services/OrderAPI";

const OrderDetails = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [cancelling, setCancelling] = useState(false);
    const [actionMessage, setActionMessage] = useState("");
    const [actionError, setActionError] = useState("");

    // Fetch order details
    const fetchOrder = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await GetSingleOrder(id);
            setOrder(data.order);

        } catch (error) {
            console.error("Get order error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to load order details."
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrder();
    }, [id]);

    // Cancel order
    const handleCancelOrder = async () => {

        const confirmed = window.confirm(
            "Are you sure you want to cancel this order?"
        );

        if (!confirmed) return;

        try {
            setCancelling(true);
            setActionMessage("");
            setActionError("");

            const data = await CancelOrder(order._id);

            setOrder(data.order);

            setActionMessage(
                data.message || "Order cancelled successfully."
            );

        } catch (error) {
            console.error("Cancel order error:", error);

            setActionError(
                error.response?.data?.message ||
                "Unable to cancel your order."
            );

        } finally {
            setCancelling(false);
        }
    };

    // Format date
    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-US", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    };

    // Format order status
    const getStatus = (status) => {

        const statuses = {
            pending: "Pending",
            confirmed: "Confirmed",
            processing: "Processing",
            out_for_delivery: "On the Way",
            delivered: "Delivered",
            cancelled: "Cancelled"
        };

        return statuses[status] || status;
    };

    // Status styling
    const getStatusStyle = (status) => {

        const styles = {
            pending: "bg-yellow-100 text-yellow-700",
            confirmed: "bg-blue-100 text-blue-700",
            processing: "bg-indigo-100 text-indigo-700",
            out_for_delivery: "bg-purple-100 text-purple-700",
            delivered: "bg-green-100 text-green-700",
            cancelled: "bg-red-100 text-red-700"
        };

        return styles[status] || "bg-gray-100 text-gray-700";
    };

    // Order tracking steps
    const steps = [
        {
            status: "pending",
            title: "Order Placed",
            description: "Your order has been placed successfully."
        },
        {
            status: "confirmed",
            title: "Order Confirmed",
            description: "Your order has been confirmed."
        },
        {
            status: "processing",
            title: "Preparing Order",
            description: "Your items are being prepared."
        },
        {
            status: "out_for_delivery",
            title: "Out for Delivery",
            description: "Your order is on its way."
        },
        {
            status: "delivered",
            title: "Delivered",
            description: "Your order has been delivered."
        }
    ];

    const statusOrder = [
        "pending",
        "confirmed",
        "processing",
        "out_for_delivery",
        "delivered"
    ];

    const currentStep = order
        ? statusOrder.indexOf(order.orderStatus)
        : -1;

    const isCancelled = order?.orderStatus === "cancelled";

    // Loading state
    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <RefreshCw
                    size={32}
                    className="animate-spin text-[#174C38]"
                />
            </div>
        );
    }

    // Error state
    if (error || !order) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4">
                <Package size={48} className="text-gray-400" />

                <p className="text-center font-medium text-gray-600">
                    {error || "Order not found."}
                </p>

                <button
                    onClick={() => navigate("/customer/orders")}
                    className="rounded-xl bg-[#174C38] px-6 py-3 font-semibold text-white"
                >
                    Back to Orders
                </button>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">

            {/* Back Button */}
            <button
                onClick={() => navigate("/customer/orders")}
                className="flex items-center gap-2 font-medium text-gray-600 transition hover:text-[#174C38]"
            >
                <ArrowLeft size={18} />
                Back to Orders
            </button>

            {/* Order Header */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                    <div>
                        <p className="text-sm text-gray-500">
                            Order ID
                        </p>

                        <h1 className="mt-1 text-xl font-bold text-gray-900">
                            #{order._id}
                        </h1>

                        <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                            <CalendarDays size={16} />
                            {formatDate(order.createdAt)}
                        </p>
                    </div>

                    <div className="flex flex-col items-start gap-2 sm:items-end">

                        <span className={`rounded-full px-4 py-2 text-sm font-semibold ${getStatusStyle(order.orderStatus)}`}>
                            {getStatus(order.orderStatus)}
                        </span>

                        <p className="text-xl font-bold text-[#174C38]">
                            NPR {order.totalAmount}
                        </p>

                    </div>

                </div>

            </div>

            {/* Cancellation Feedback */}
            {actionMessage && (
                <div className="rounded-xl bg-green-50 p-4 text-sm font-semibold text-green-700">
                    {actionMessage}
                </div>
            )}

            {actionError && (
                <div className="rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-600">
                    {actionError}
                </div>
            )}

            {/* Order Tracking */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

                <h2 className="mb-6 text-lg font-bold text-gray-900">
                    Order Tracking
                </h2>

                {isCancelled ? (

                    <div className="flex items-center gap-4 rounded-xl bg-red-50 p-5">
                        <XCircle size={32} className="text-red-500" />

                        <div>
                            <h3 className="font-bold text-red-700">
                                Order Cancelled
                            </h3>

                            <p className="mt-1 text-sm text-red-600">
                                This order has been cancelled.
                            </p>
                        </div>
                    </div>

                ) : (

                    <div className="space-y-6">

                        {steps.map((step, index) => {

                            const completed = index <= currentStep;
                            const active = index === currentStep;

                            return (
                                <div
                                    key={step.status}
                                    className="flex gap-4"
                                >

                                    <div className="flex flex-col items-center">

                                        <div className={`flex h-10 w-10 items-center justify-center rounded-full ${
                                            completed
                                                ? "bg-[#174C38] text-white"
                                                : "bg-gray-100 text-gray-400"
                                        }`}>
                                            {completed ? (
                                                <CheckCircle2 size={20} />
                                            ) : (
                                                <Clock size={20} />
                                            )}
                                        </div>

                                        {index !== steps.length - 1 && (
                                            <div className={`my-1 min-h-8 w-0.5 ${
                                                completed
                                                    ? "bg-[#174C38]"
                                                    : "bg-gray-200"
                                            }`} />
                                        )}

                                    </div>

                                    <div className="pb-4">

                                        <h3 className={`font-semibold ${
                                            completed
                                                ? "text-gray-900"
                                                : "text-gray-400"
                                        }`}>
                                            {step.title}
                                        </h3>

                                        <p className="mt-1 text-sm text-gray-500">
                                            {active
                                                ? step.description
                                                : completed
                                                    ? step.description
                                                    : "Waiting for previous step."
                                            }
                                        </p>

                                    </div>

                                </div>
                            );
                        })}

                    </div>

                )}

            </div>

            {/* Ordered Products */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

                <h2 className="mb-5 flex items-center gap-2 text-lg font-bold text-gray-900">
                    <ShoppingBag size={20} />
                    Ordered Products
                </h2>

                <div className="space-y-5">

                    {order.items.map((item, index) => (

                        <div
                            key={item._id || index}
                            className="flex items-center gap-4"
                        >

                            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-gray-100">

                                {item.image && (
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="h-full w-full object-cover"
                                    />
                                )}

                            </div>

                            <div className="min-w-0 flex-1">

                                <h3 className="truncate font-semibold text-gray-900">
                                    {item.name}
                                </h3>

                                <p className="mt-1 text-sm text-gray-500">
                                    Quantity: {item.quantity}
                                </p>

                                <p className="mt-1 font-semibold text-[#174C38]">
                                    NPR {item.price}
                                </p>

                            </div>

                            <p className="font-bold text-gray-900">
                                NPR {item.total}
                            </p>

                        </div>

                    ))}

                </div>

            </div>

            {/* Delivery Address */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

                <h2 className="mb-5 flex items-center gap-2 text-lg font-bold text-gray-900">
                    <MapPin size={20} />
                    Delivery Address
                </h2>

                <div className="space-y-3">

                    <div className="flex items-center gap-3">
                        <User size={18} className="text-gray-400" />

                        <p className="font-semibold text-gray-800">
                            {order.deliveryAddress?.fullName}
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <Phone size={18} className="text-gray-400" />

                        <p className="text-gray-600">
                            {order.deliveryAddress?.phone}
                        </p>
                    </div>

                    <p className="text-sm leading-6 text-gray-600">
                        {[
                            order.deliveryAddress?.street,
                            order.deliveryAddress?.landmark,
                            order.deliveryAddress?.city,
                            order.deliveryAddress?.district,
                            order.deliveryAddress?.province
                        ]
                            .filter(Boolean)
                            .join(", ")}
                    </p>

                </div>

            </div>

            {/* Payment Details */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

                <h2 className="mb-5 flex items-center gap-2 text-lg font-bold text-gray-900">
                    <CreditCard size={20} />
                    Payment Details
                </h2>

                <div className="space-y-3 text-sm">

                    <div className="flex justify-between">
                        <span className="text-gray-500">
                            Payment Method
                        </span>

                        <span className="font-semibold uppercase text-gray-800">
                            {order.paymentMethod}
                        </span>
                    </div>

                    <div className="flex justify-between">
                        <span className="text-gray-500">
                            Payment Status
                        </span>

                        <span className="font-semibold capitalize text-gray-800">
                            {order.paymentStatus}
                        </span>
                    </div>

                    <div className="flex justify-between">
                        <span className="text-gray-500">
                            Subtotal
                        </span>

                        <span className="font-medium text-gray-800">
                            NPR {order.subtotal}
                        </span>
                    </div>

                    <div className="flex justify-between">
                        <span className="text-gray-500">
                            Delivery Fee
                        </span>

                        <span className="font-medium text-gray-800">
                            NPR {order.deliveryFee}
                        </span>
                    </div>

                    <div className="flex justify-between border-t border-gray-100 pt-3">
                        <span className="font-bold text-gray-900">
                            Total Amount
                        </span>

                        <span className="text-lg font-bold text-[#174C38]">
                            NPR {order.totalAmount}
                        </span>
                    </div>

                </div>

            </div>

            {/* Bottom Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3">

                <button
                    onClick={() => navigate("/customer/orders")}
                    className="flex items-center gap-2 rounded-xl border border-gray-200 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                    <ArrowLeft size={18} />
                    Back to Orders
                </button>

                {order.orderStatus === "pending" && (
                    <button
                        onClick={handleCancelOrder}
                        disabled={cancelling}
                        className="flex items-center gap-2 rounded-xl border border-red-200 px-6 py-3 font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <XCircle size={18} />

                        {cancelling
                            ? "Cancelling..."
                            : "Cancel Order"
                        }
                    </button>
                )}

            </div>

        </div>
    );
};

export default OrderDetails;