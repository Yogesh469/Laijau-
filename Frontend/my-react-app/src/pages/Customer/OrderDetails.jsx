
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

import { GetSingleOrder } from "../../Services/OrderAPI";

const OrderDetails = () => {
    const { orderId } = useParams();
    const navigate = useNavigate();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch single order
    const fetchOrder = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await GetSingleOrder(orderId);

            setOrder(data.order);
        } catch (error) {
            console.error("Fetch order error:", error);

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
    }, [orderId]);

    // Format date
    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleDateString("en-NP", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });
    };

    // Backend status mapping
    const getStatus = (status) => {
        switch (status) {
            case "pending":
                return "Order Placed";

            case "confirmed":
                return "Order Confirmed";

            case "processing":
                return "Processing";

            case "out_for_delivery":
                return "Out for Delivery";

            case "delivered":
                return "Delivered";

            case "cancelled":
                return "Cancelled";

            default:
                return status;
        }
    };

    // Status styles
    const getStatusStyle = (status) => {
        switch (status) {
            case "delivered":
                return "bg-green-100 text-green-700";

            case "out_for_delivery":
                return "bg-blue-100 text-blue-700";

            case "cancelled":
                return "bg-red-100 text-red-700";

            default:
                return "bg-yellow-100 text-yellow-700";
        }
    };

    const steps = [
        {
            status: "pending",
            title: "Order Placed",
            description: "Your order has been received."
        },
        {
            status: "confirmed",
            title: "Order Confirmed",
            description: "Your order has been confirmed."
        },
        {
            status: "processing",
            title: "Processing",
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

    const currentStep = statusOrder.indexOf(order?.orderStatus);

    // Loading state
    if (loading) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center">
                <RefreshCw
                    size={35}
                    className="animate-spin text-brand"
                />

                <p className="mt-4 text-sm text-body">
                    Loading order details...
                </p>
            </div>
        );
    }

    // Error state
    if (error || !order) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-2xl bg-white p-8 text-center">

                <XCircle size={42} className="text-red-500" />

                <h2 className="mt-4 text-xl font-bold text-heading">
                    Unable to Load Order
                </h2>

                <p className="mt-2 text-sm text-body">
                    {error || "Order not found."}
                </p>

                <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button
                        onClick={fetchOrder}
                        className="rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white"
                    >
                        Try Again
                    </button>

                    <button
                        onClick={() => navigate("/customer/orders")}
                        className="rounded-xl border border-border px-5 py-3 text-sm font-semibold text-brand"
                    >
                        Back to Orders
                    </button>
                </div>
            </div>
        );
    }

    const address = order.deliveryAddress || {};

    const isCancelled = order.orderStatus === "cancelled";

    const totalItems = order.items?.reduce(
        (total, item) => total + item.quantity,
        0
    ) || 0;

    return (
        <div className="mx-auto max-w-7xl space-y-8">

            {/* Back Button */}
            <button
                onClick={() => navigate("/customer/orders")}
                className="flex items-center gap-2 text-sm font-semibold text-brand transition hover:opacity-70"
            >
                <ArrowLeft size={18} />
                Back to My Orders
            </button>

            {/* Page Heading */}
            <section>
                <p className="text-sm font-semibold uppercase tracking-wider text-brand">
                    Swift Marketplace
                </p>

                <h1 className="mt-2 text-3xl font-bold text-heading sm:text-4xl">
                    Order Details
                </h1>

                <p className="mt-2 text-sm text-body">
                    View your order information and delivery details.
                </p>
            </section>

            {/* Order Header */}
            <section className="rounded-2xl border border-border bg-white p-6 shadow-sm">

                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                    <div>
                        <p className="text-xs font-medium text-body">
                            ORDER ID
                        </p>

                        <h2 className="mt-2 break-all text-lg font-bold text-heading">
                            {order._id}
                        </h2>

                        <div className="mt-3 flex items-center gap-2 text-sm text-body">
                            <CalendarDays size={16} />
                            Placed on {formatDate(order.createdAt)}
                        </div>
                    </div>

                    <div className="space-y-3 sm:text-right">

                        <span className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${getStatusStyle(order.orderStatus)}`}>
                            {isCancelled ? (
                                <XCircle size={16} />
                            ) : order.orderStatus === "delivered" ? (
                                <CheckCircle2 size={16} />
                            ) : (
                                <Clock size={16} />
                            )}

                            {getStatus(order.orderStatus)}
                        </span>

                        <p className="text-2xl font-bold text-brand">
                            Rs. {Number(order.totalAmount || 0).toLocaleString("en-IN")}
                        </p>
                    </div>

                </div>
            </section>

            {/* Order Progress */}
            <section className="rounded-2xl border border-border bg-white p-6 shadow-sm">

                <h2 className="text-xl font-bold text-heading">
                    Order Tracking
                </h2>

                <p className="mt-1 text-sm text-body">
                    Follow the progress of your order.
                </p>

                {isCancelled ? (
                    <div className="mt-6 rounded-xl bg-red-50 p-5">
                        <div className="flex items-center gap-3 text-red-600">
                            <XCircle size={25} />

                            <h3 className="font-bold">
                                Order Cancelled
                            </h3>
                        </div>

                        <p className="mt-2 text-sm text-red-600">
                            This order has been cancelled.
                        </p>
                    </div>
                ) : (
                    <div className="mt-8 space-y-6">

                        {steps.map((step, index) => {
                            const completed = currentStep >= index;
                            const active = currentStep === index;

                            return (
                                <div
                                    key={step.status}
                                    className="flex gap-4"
                                >
                                    <div className="flex flex-col items-center">

                                        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                                            completed
                                                ? "bg-brand text-white"
                                                : "bg-gray-100 text-gray-400"
                                        }`}>
                                            {completed ? (
                                                <CheckCircle2 size={20} />
                                            ) : (
                                                <Package size={19} />
                                            )}
                                        </div>

                                        {index !== steps.length - 1 && (
                                            <div className={`mt-2 min-h-8 w-0.5 ${
                                                completed && currentStep > index
                                                    ? "bg-brand"
                                                    : "bg-gray-200"
                                            }`} />
                                        )}

                                    </div>

                                    <div className="pb-3">
                                        <h3 className={`font-bold ${
                                            completed
                                                ? "text-heading"
                                                : "text-gray-400"
                                        }`}>
                                            {step.title}
                                        </h3>

                                        <p className="mt-1 text-sm text-body">
                                            {step.description}
                                        </p>

                                        {active && (
                                            <span className="mt-2 inline-block rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                                                Current Status
                                            </span>
                                        )}
                                    </div>
                                </div>
                            );
                        })}

                    </div>
                )}
            </section>

            {/* Products */}
            <section className="rounded-2xl border border-border bg-white p-6 shadow-sm">

                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-heading">
                        Ordered Products
                    </h2>

                    <span className="text-sm text-body">
                        {totalItems} items
                    </span>
                </div>

                <div className="mt-6 divide-y divide-border">

                    {order.items?.map((item, index) => (
                        <div
                            key={item.product || index}
                            className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between"
                        >

                            <div className="flex items-center gap-4">

                                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100">

                                    {item.image ? (
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <ShoppingBag
                                            size={28}
                                            className="text-gray-400"
                                        />
                                    )}

                                </div>

                                <div>
                                    <h3 className="font-bold text-heading">
                                        {item.name}
                                    </h3>

                                    <p className="mt-1 text-sm text-body">
                                        Quantity: {item.quantity}
                                    </p>

                                    <p className="mt-1 text-sm text-body">
                                        Rs. {Number(item.price || 0).toLocaleString("en-IN")} each
                                    </p>
                                </div>

                            </div>

                            <p className="font-bold text-brand">
                                Rs. {Number(item.total || 0).toLocaleString("en-IN")}
                            </p>

                        </div>
                    ))}

                </div>
            </section>

            {/* Delivery and Payment */}
            <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">

                {/* Delivery Address */}
                <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">

                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-green-50 p-3 text-brand">
                            <MapPin size={22} />
                        </div>

                        <h2 className="text-xl font-bold text-heading">
                            Delivery Address
                        </h2>
                    </div>

                    <div className="mt-6 space-y-4">

                        <div className="flex items-start gap-3">
                            <User size={18} className="mt-1 text-brand" />

                            <div>
                                <p className="text-xs text-body">
                                    Recipient
                                </p>

                                <p className="mt-1 font-semibold text-heading">
                                    {address.fullName || "N/A"}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <Phone size={18} className="mt-1 text-brand" />

                            <div>
                                <p className="text-xs text-body">
                                    Phone Number
                                </p>

                                <p className="mt-1 font-semibold text-heading">
                                    {address.phone || "N/A"}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <MapPin size={18} className="mt-1 text-brand" />

                            <div>
                                <p className="text-xs text-body">
                                    Address
                                </p>

                                <p className="mt-1 font-semibold text-heading">
                                    {[
                                        address.street,
                                        address.landmark,
                                        address.city,
                                        address.district,
                                        address.province
                                    ].filter(Boolean).join(", ") || "N/A"}
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Payment Details */}
                <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">

                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-green-50 p-3 text-brand">
                            <CreditCard size={22} />
                        </div>

                        <h2 className="text-xl font-bold text-heading">
                            Payment Details
                        </h2>
                    </div>

                    <div className="mt-6 space-y-5">

                        <div className="flex justify-between gap-3">
                            <span className="text-sm text-body">
                                Payment Method
                            </span>

                            <span className="text-sm font-semibold capitalize text-heading">
                                {order.paymentMethod === "cod"
                                    ? "Cash on Delivery"
                                    : order.paymentMethod}
                            </span>
                        </div>

                        <div className="flex justify-between gap-3">
                            <span className="text-sm text-body">
                                Payment Status
                            </span>

                            <span className="text-sm font-semibold capitalize text-heading">
                                {order.paymentStatus}
                            </span>
                        </div>

                        <div className="flex justify-between gap-3">
                            <span className="text-sm text-body">
                                Subtotal
                            </span>

                            <span className="text-sm font-semibold text-heading">
                                Rs. {Number(order.subtotal || 0).toLocaleString("en-IN")}
                            </span>
                        </div>

                        <div className="flex justify-between gap-3">
                            <span className="text-sm text-body">
                                Delivery Fee
                            </span>

                            <span className="text-sm font-semibold text-heading">
                                Rs. {Number(order.deliveryFee || 0).toLocaleString("en-IN")}
                            </span>
                        </div>

                        <div className="border-t border-border pt-5">
                            <div className="flex justify-between gap-3">
                                <span className="font-bold text-heading">
                                    Total Amount
                                </span>

                                <span className="text-xl font-bold text-brand">
                                    Rs. {Number(order.totalAmount || 0).toLocaleString("en-IN")}
                                </span>
                            </div>
                        </div>

                    </div>
                </div>

            </section>

            {/* Bottom Navigation */}
            <div className="flex flex-wrap gap-3">
                <button
                    onClick={() => navigate("/customer/orders")}
                    className="flex items-center gap-2 rounded-xl bg-brand px-6 py-3 font-semibold text-white transition hover:opacity-90"
                >
                    <ArrowLeft size={18} />
                    Back to My Orders
                </button>

                <button
                    onClick={() => navigate("/customer")}
                    className="flex items-center gap-2 rounded-xl border border-border px-6 py-3 font-semibold text-brand transition hover:bg-gray-50"
                >
                    <ShoppingBag size={18} />
                    Continue Shopping
                </button>
            </div>

        </div>
    );
};

export default OrderDetails;
