
import { useEffect, useState } from "react";
import {
    Package,
    Truck,
    CheckCircle2,
    Clock,
    XCircle,
    ArrowUpRight,
    ShoppingBag,
    RefreshCw
} from "lucide-react";

import { GetMyOrders } from "../../Services/OrderAPI";
import { useNavigate } from "react-router";

const Orders = () => {
    const nav=useNavigate()
    const [activeFilter, setActiveFilter] = useState("All");
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch customer orders
    const fetchOrders = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await GetMyOrders();

            setOrders(data.orders || []);
        } catch (error) {
            console.error("Fetch orders error:", error);

            setError(
                error.response?.data?.message ||
                "Failed to load your orders. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    // Convert backend status into UI status
    const getDisplayStatus = (status) => {
        switch (status) {
            case "pending":
            case "confirmed":
            case "processing":
                return "Processing";

            case "out_for_delivery":
                return "On the Way";

            case "delivered":
                return "Delivered";

            case "cancelled":
                return "Cancelled";

            default:
                return status;
        }
    };

    const filters = [
        "All",
        "Processing",
        "On the Way",
        "Delivered",
        "Cancelled"
    ];

    const filteredOrders = orders.filter((order) => {
        const displayStatus = getDisplayStatus(order.orderStatus);

        return (
            activeFilter === "All" ||
            displayStatus === activeFilter
        );
    });

    const getStatusStyle = (status) => {
        switch (status) {
            case "Delivered":
                return "bg-green-100 text-green-700";

            case "On the Way":
                return "bg-blue-100 text-blue-700";

            case "Processing":
                return "bg-yellow-100 text-yellow-700";

            case "Cancelled":
                return "bg-red-100 text-red-700";

            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case "Delivered":
                return <CheckCircle2 size={16} />;

            case "On the Way":
                return <Truck size={16} />;

            case "Processing":
                return <Clock size={16} />;

            case "Cancelled":
                return <XCircle size={16} />;

            default:
                return <Package size={16} />;
        }
    };

    // Format order date
    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        return new Date(date).toLocaleDateString("en-NP", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    // Count total product quantities
    const getTotalItems = (order) => {
        return order.items?.reduce(
            (total, item) => total + item.quantity,
            0
        ) || 0;
    };

    // Summary counts
    const processingCount = orders.filter(
        order => getDisplayStatus(order.orderStatus) === "Processing"
    ).length;

    const onTheWayCount = orders.filter(
        order => getDisplayStatus(order.orderStatus) === "On the Way"
    ).length;

    const deliveredCount = orders.filter(
        order => getDisplayStatus(order.orderStatus) === "Delivered"
    ).length;

    return (
        <div className="mx-auto max-w-7xl space-y-8">

            {/* Page Heading */}
            <section>
                <p className="text-sm font-semibold uppercase tracking-wider text-brand">
                    Swift Marketplace
                </p>

                <h1 className="mt-2 text-3xl font-bold text-heading sm:text-4xl">
                    My Orders
                </h1>

                <p className="mt-2 text-body">
                    Track and manage all your purchases in one place.
                </p>
            </section>

            {/* Order Summary */}
            <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-body">
                            Total Orders
                        </p>

                        <Package size={22} className="text-brand" />
                    </div>

                    <h2 className="mt-4 text-3xl font-bold text-heading">
                        {orders.length}
                    </h2>
                </div>

                <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-body">
                            Processing
                        </p>

                        <Clock size={22} className="text-yellow-600" />
                    </div>

                    <h2 className="mt-4 text-3xl font-bold text-heading">
                        {processingCount}
                    </h2>
                </div>

                <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-body">
                            On the Way
                        </p>

                        <Truck size={22} className="text-blue-600" />
                    </div>

                    <h2 className="mt-4 text-3xl font-bold text-heading">
                        {onTheWayCount}
                    </h2>
                </div>

                <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-body">
                            Delivered
                        </p>

                        <CheckCircle2 size={22} className="text-green-600" />
                    </div>

                    <h2 className="mt-4 text-3xl font-bold text-heading">
                        {deliveredCount}
                    </h2>
                </div>

            </section>

            {/* Order Filters */}
            <section>
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-heading">
                        Order History
                    </h2>

                    <p className="mt-1 text-sm text-body">
                        View all your recent orders.
                    </p>
                </div>

                <div className="flex gap-3 overflow-x-auto pb-3">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            type="button"
                            onClick={() => setActiveFilter(filter)}
                            className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                                activeFilter === filter
                                    ? "bg-brand text-white shadow-md"
                                    : "border border-border bg-white text-body hover:border-brand hover:text-brand"
                            }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </section>

            {/* Orders List */}
            <section className="space-y-5">

                {/* Loading State */}
                {loading && (
                    <div className="rounded-2xl border border-border bg-white py-16 text-center">
                        <RefreshCw
                            size={32}
                            className="mx-auto animate-spin text-brand"
                        />

                        <p className="mt-4 text-sm text-body">
                            Loading your orders...
                        </p>
                    </div>
                )}

                {/* Error State */}
                {!loading && error && (
                    <div className="rounded-2xl border border-red-200 bg-white py-12 text-center">
                        <XCircle
                            size={38}
                            className="mx-auto text-red-500"
                        />

                        <h3 className="mt-4 text-lg font-bold text-heading">
                            Unable to Load Orders
                        </h3>

                        <p className="mt-2 text-sm text-body">
                            {error}
                        </p>

                        <button
                            type="button"
                            onClick={fetchOrders}
                            className="mt-5 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white hover:opacity-90"
                        >
                            Try Again
                        </button>
                    </div>
                )}

                {/* Actual Orders */}
                {!loading && !error && filteredOrders.map((order) => {
                    const status = getDisplayStatus(order.orderStatus);
                    const firstItem = order.items?.[0];

                    const productImage =
                        typeof firstItem?.image === "string"
                            ? firstItem.image
                            : firstItem?.image?.[0];

                    return (
                        <div
                            key={order._id}
                            className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition hover:shadow-md"
                        >
                            {/* Order Header */}
                            <div className="flex flex-col justify-between gap-4 border-b border-border p-5 sm:flex-row sm:items-center">

                                <div>
                                    <p className="text-xs font-medium text-body">
                                        ORDER ID
                                    </p>

                                    <h3 className="mt-1 font-bold text-heading">
                                        {order._id}
                                    </h3>
                                </div>

                                <div>
                                    <p className="text-xs font-medium text-body">
                                        ORDER DATE
                                    </p>

                                    <p className="mt-1 text-sm font-semibold text-heading">
                                        {formatDate(order.createdAt)}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs font-medium text-body">
                                        TOTAL AMOUNT
                                    </p>

                                    <p className="mt-1 text-lg font-bold text-brand">
                                        Rs. {Number(order.totalAmount || 0).toLocaleString("en-IN")}
                                    </p>
                                </div>

                                <span className={`flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs font-bold ${getStatusStyle(status)}`}>
                                    {getStatusIcon(status)}
                                    {status}
                                </span>

                            </div>

                            {/* Order Body */}
                            <div className="flex flex-col justify-between gap-5 p-5 sm:flex-row sm:items-center">

                                <div className="flex items-center gap-4">

                                    <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100">
                                        {productImage ? (
                                            <img
                                                src={productImage}
                                                alt={firstItem?.name || "Product"}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <Package
                                                size={30}
                                                className="text-gray-400"
                                            />
                                        )}
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-heading">
                                            {firstItem?.name || "Order"}
                                        </h4>

                                        <p className="mt-1 text-sm text-body">
                                            {getTotalItems(order)} items in this order
                                        </p>

                                        {order.items?.length > 1 && (
                                            <p className="mt-1 text-xs text-body">
                                                + {order.items.length - 1} more products
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    className="flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
                                    onClick={()=>nav(`/customer/orders/${order._id}`)}
                                >
                                    View Details
                                    <ArrowUpRight size={17} />
                                </button>

                            </div>
                        </div>
                    );
                })}

                {/* Empty State */}
                {!loading && !error && filteredOrders.length === 0 && (
                    <div className="rounded-2xl border border-border bg-white py-16 text-center">
                        <ShoppingBag
                            size={42}
                            className="mx-auto text-body"
                        />

                        <h3 className="mt-4 text-xl font-bold text-heading">
                            No Orders Found
                        </h3>

                        <p className="mt-2 text-sm text-body">
                            {orders.length === 0
                                ? "You haven't placed any orders yet."
                                : "There are no orders in this category yet."}
                        </p>
                    </div>
                )}

            </section>

        </div>
    );
};

export default Orders;
