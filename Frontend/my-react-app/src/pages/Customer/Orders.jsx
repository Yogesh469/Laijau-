
import { useState } from "react";
import {
    Package,
    Truck,
    CheckCircle2,
    Clock,
    XCircle,
    ArrowUpRight,
    ShoppingBag
} from "lucide-react";

const Orders = () => {
    const [activeFilter, setActiveFilter] = useState("All");

    const orders = [
        {
            id: "SWF-1001",
            date: "Dec 10, 2026",
            items: 3,
            total: 1250,
            status: "Delivered",
            products: ["Fresh Red Apples", "Fresh Strawberries", "Milk"],
            image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300"
        },
        {
            id: "SWF-1002",
            date: "Dec 11, 2026",
            items: 2,
            total: 3499,
            status: "On the Way",
            products: ["Wireless Headphones", "Phone Case"],
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300"
        },
        {
            id: "SWF-1003",
            date: "Dec 09, 2026",
            items: 1,
            total: 799,
            status: "Processing",
            products: ["Skincare Essentials"],
            image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=300"
        },
        {
            id: "SWF-1004",
            date: "Dec 07, 2026",
            items: 2,
            total: 1899,
            status: "Cancelled",
            products: ["Casual Sneakers", "Socks"],
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300"
        }
    ];

    const filters = [
        "All",
        "Processing",
        "On the Way",
        "Delivered",
        "Cancelled"
    ];

    const filteredOrders = orders.filter((order) => {
        return activeFilter === "All" || order.status === activeFilter;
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
                        {orders.filter(order => order.status === "Processing").length}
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
                        {orders.filter(order => order.status === "On the Way").length}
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
                        {orders.filter(order => order.status === "Delivered").length}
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

                {filteredOrders.map((order) => (
                    <div
                        key={order.id}
                        className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition hover:shadow-md"
                    >
                        {/* Order Header */}
                        <div className="flex flex-col justify-between gap-4 border-b border-border p-5 sm:flex-row sm:items-center">

                            <div>
                                <p className="text-xs font-medium text-body">
                                    ORDER ID
                                </p>

                                <h3 className="mt-1 font-bold text-heading">
                                    {order.id}
                                </h3>
                            </div>

                            <div>
                                <p className="text-xs font-medium text-body">
                                    ORDER DATE
                                </p>

                                <p className="mt-1 text-sm font-semibold text-heading">
                                    {order.date}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs font-medium text-body">
                                    TOTAL AMOUNT
                                </p>

                                <p className="mt-1 text-lg font-bold text-brand">
                                    Rs. {order.total.toLocaleString("en-IN")}
                                </p>
                            </div>

                            <span className={`flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs font-bold ${getStatusStyle(order.status)}`}>
                                {getStatusIcon(order.status)}
                                {order.status}
                            </span>

                        </div>

                        {/* Order Body */}
                        <div className="flex flex-col justify-between gap-5 p-5 sm:flex-row sm:items-center">

                            <div className="flex items-center gap-4">
                                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-gray-100">
                                    <img
                                        src={order.image}
                                        alt={order.products[0]}
                                        className="h-full w-full object-cover"
                                    />
                                </div>

                                <div>
                                    <h4 className="font-bold text-heading">
                                        {order.products[0]}
                                    </h4>

                                    <p className="mt-1 text-sm text-body">
                                        {order.items} items in this order
                                    </p>

                                    {order.products.length > 1 && (
                                        <p className="mt-1 text-xs text-body">
                                            + {order.products.length - 1} more products
                                        </p>
                                    )}
                                </div>
                            </div>

                            <button
                                type="button"
                                className="flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
                            >
                                View Details
                                <ArrowUpRight size={17} />
                            </button>

                        </div>
                    </div>
                ))}

                {/* Empty State */}
                {filteredOrders.length === 0 && (
                    <div className="rounded-2xl border border-border bg-white py-16 text-center">
                        <ShoppingBag
                            size={42}
                            className="mx-auto text-body"
                        />

                        <h3 className="mt-4 text-xl font-bold text-heading">
                            No Orders Found
                        </h3>

                        <p className="mt-2 text-sm text-body">
                            There are no orders in this category yet.
                        </p>
                    </div>
                )}

            </section>

        </div>
    );
};

export default Orders;
