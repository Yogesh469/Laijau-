
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";

import {
    ShoppingBag,
    Trash2,
    Plus,
    Minus,
    ArrowRight,
    ShoppingCart,
    Package,
    RefreshCw,
    Truck,
    ShieldCheck
} from "lucide-react";

import {
    GetCart,
    UpdateCartQuantity,
    RemoveFromCart
} from "../../Services/CartAPI";

import { setCart } from "../../redux/Features/Cart/cartSlice.js";

const Cart = () => {
    const nav=useNavigate()
    const dispatch = useDispatch();
    

    const cartItems = useSelector((state) => state.cart.items);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingId, setUpdatingId] = useState(null);
    const [removingId, setRemovingId] = useState(null);

    // Fetch cart
    const fetchCart = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await GetCart();

            console.log("CART API RESPONSE:", data);
            console.log("CART ITEMS:", data.cart?.items);

            dispatch(setCart(data.cart?.items || []));

        } catch (error) {
            console.error("Cart fetching error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to load your cart. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    // Update quantity
    const handleQuantityChange = async (productId, quantity) => {
        if (quantity < 1) return;

        try {
            setUpdatingId(productId);
            setError("");

            await UpdateCartQuantity(productId, quantity);

            const data = await GetCart();

            dispatch(setCart(data.cart?.items || []));

        } catch (error) {
            console.error("Quantity update error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to update quantity."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    // Remove product
    const handleRemove = async (productId) => {
        try {
            setRemovingId(productId);
            setError("");

            await RemoveFromCart(productId);

            const data = await GetCart();

            dispatch(setCart(data.cart?.items || []));

        } catch (error) {
            console.error("Remove cart item error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to remove product."
            );
        } finally {
            setRemovingId(null);
        }
    };

    // Price calculations
    const subtotal = cartItems.reduce((total, item) => {
        const product = item.product;

        if (!product) return total;

        const price = product.discountPrice ?? product.price ?? 0;

        return total + price * item.quantity;
    }, 0);

    const originalTotal = cartItems.reduce((total, item) => {
        const product = item.product;

        if (!product) return total;

        return total + (product.price ?? 0) * item.quantity;
    }, 0);

    const totalSavings = originalTotal - subtotal;

    const totalQuantity = cartItems.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    // Loading skeleton
    if (loading) {
        return (
            <div className="mx-auto max-w-7xl animate-pulse space-y-6">
                <div className="h-9 w-48 rounded-lg bg-gray-200" />

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    <div className="space-y-4 lg:col-span-2">
                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="h-36 rounded-2xl bg-gray-200"
                            />
                        ))}
                    </div>

                    <div className="h-80 rounded-2xl bg-gray-200" />
                </div>
            </div>
        );
    }

    // Error state
    if (error && cartItems.length === 0) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
                <Package size={55} className="text-gray-300" />

                <h2 className="mt-5 text-2xl font-bold text-heading">
                    Something Went Wrong
                </h2>

                <p className="mt-2 text-body">
                    {error}
                </p>

                <button
                    onClick={fetchCart}
                    className="mt-6 flex items-center gap-2 rounded-xl bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-light"
                >
                    <RefreshCw size={18} />
                    Try Again
                </button>
            </div>
        );
    }

    // Empty cart
    if (cartItems.length === 0) {
        return (
            <div className="flex min-h-[65vh] flex-col items-center justify-center text-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-green-50">
                    <ShoppingBag size={45} className="text-brand" />
                </div>

                <h2 className="mt-6 text-2xl font-bold text-heading">
                    Your Cart is Empty
                </h2>

                <p className="mt-2 max-w-sm text-body">
                    Looks like you haven't added anything to your cart yet.
                    Discover something you'll love!
                </p>

                <Link
                    to="/customer/products"
                    className="mt-7 flex items-center gap-2 rounded-xl bg-brand px-7 py-3.5 font-bold text-white transition hover:bg-brand-light"
                >
                    <ShoppingCart size={19} />
                    Start Shopping
                    <ArrowRight size={18} />
                </Link>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-7xl space-y-8">

            {/* Page Heading */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-heading">
                        My Cart
                    </h1>

                    <p className="mt-2 text-sm text-body">
                        {totalQuantity} items in your shopping cart
                    </p>
                </div>

                <Link
                    to="/customer/products"
                    className="flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-light"
                >
                    Continue Shopping
                    <ArrowRight size={17} />
                </Link>
            </div>

            {error && (
                <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                    {error}
                </p>
            )}

            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

                {/* Cart Products */}
                <div className="space-y-4 lg:col-span-2">

                    {cartItems.map((item) => {
                        const product = item.product;

                        // Handle missing populated product
                        if (!product) {
                            return (
                                <div
                                    key={item._id}
                                    className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600"
                                >
                                    Product information is unavailable.
                                    Please remove this item or contact support.
                                </div>
                            );
                        }

                        const productId = product._id;

                        const price =
                            product.discountPrice ?? product.price ?? 0;

                        const isUpdating = updatingId === productId;
                        const isRemoving = removingId === productId;

                        return (
                            <div
                                key={item._id || productId}
                                className="flex flex-col gap-5 rounded-2xl border border-border bg-white p-4 shadow-sm transition hover:shadow-md sm:flex-row"
                            >

                                {/* Product Image */}
                                <div className="h-32 w-full shrink-0 overflow-hidden rounded-xl bg-gray-100 sm:w-32">
                                    {product.images?.length > 0 ? (
                                        <img
                                            src={product.images[0]}
                                            alt={product.name}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center">
                                            <Package
                                                size={35}
                                                className="text-gray-300"
                                            />
                                        </div>
                                    )}
                                </div>

                                {/* Product Details */}
                                <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">

                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <p className="text-xs font-bold uppercase tracking-wider text-brand">
                                                {product.category}
                                            </p>

                                            <h3 className="mt-1 text-lg font-bold text-heading">
                                                {product.name}
                                            </h3>

                                            {product.brand && (
                                                <p className="mt-1 text-xs text-body">
                                                    {product.brand}
                                                </p>
                                            )}

                                            <p className="mt-2 font-bold text-brand">
                                                Rs. {Number(price).toLocaleString("en-IN")}
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => handleRemove(productId)}
                                            disabled={isRemoving || isUpdating}
                                            aria-label={`Remove ${product.name}`}
                                            className="rounded-lg p-2 text-red-500 transition hover:bg-red-50 disabled:opacity-40"
                                        >
                                            {isRemoving ? (
                                                <RefreshCw
                                                    size={19}
                                                    className="animate-spin"
                                                />
                                            ) : (
                                                <Trash2 size={19} />
                                            )}
                                        </button>
                                    </div>

                                    {/* Quantity and Total */}
                                    <div className="flex flex-wrap items-center justify-between gap-4">

                                        <div className="flex items-center overflow-hidden rounded-lg border border-border">

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleQuantityChange(
                                                        productId,
                                                        item.quantity - 1
                                                    )
                                                }
                                                disabled={
                                                    item.quantity <= 1 ||
                                                    isUpdating ||
                                                    isRemoving
                                                }
                                                aria-label="Decrease quantity"
                                                className="flex h-9 w-9 items-center justify-center text-heading hover:bg-gray-100 disabled:opacity-40"
                                            >
                                                <Minus size={15} />
                                            </button>

                                            <span className="flex h-9 w-11 items-center justify-center border-x border-border text-sm font-bold text-heading">
                                                {isUpdating ? "..." : item.quantity}
                                            </span>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleQuantityChange(
                                                        productId,
                                                        item.quantity + 1
                                                    )
                                                }
                                                disabled={
                                                    item.quantity >= product.stock ||
                                                    isUpdating ||
                                                    isRemoving
                                                }
                                                aria-label="Increase quantity"
                                                className="flex h-9 w-9 items-center justify-center text-heading hover:bg-gray-100 disabled:opacity-40"
                                            >
                                                <Plus size={15} />
                                            </button>
                                        </div>

                                        <p className="font-bold text-heading">
                                            Rs. {(price * item.quantity).toLocaleString("en-IN")}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Order Summary */}
                <div className="rounded-2xl border border-border bg-white p-6 shadow-sm lg:sticky lg:top-24">

                    <h2 className="text-xl font-bold text-heading">
                        Order Summary
                    </h2>

                    <div className="mt-6 space-y-4 border-b border-border pb-5">

                        <div className="flex justify-between text-sm text-body">
                            <span>Items ({totalQuantity})</span>
                            <span>
                                Rs. {originalTotal.toLocaleString("en-IN")}
                            </span>
                        </div>

                        <div className="flex justify-between text-sm text-body">
                            <span>Discount</span>
                            <span className="font-semibold text-green-600">
                                - Rs. {totalSavings.toLocaleString("en-IN")}
                            </span>
                        </div>

                        <div className="flex justify-between text-sm text-body">
                            <span>Delivery Fee</span>
                            <span className="font-semibold text-green-600">
                                To be calculated
                            </span>
                        </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between">
                        <span className="font-bold text-heading">
                            Subtotal
                        </span>

                        <span className="text-2xl font-bold text-brand">
                            Rs. {subtotal.toLocaleString("en-IN")}
                        </span>
                    </div>

                    <p className="mt-2 text-xs text-body">
                        Delivery charges will be calculated at checkout.
                    </p>

                    {/* Checkout */}
                    <button
                        type="button"
                        className="mt-7 flex h-13 w-full  items-center justify-center gap-2 rounded-xl bg-[#174C38] font-bold text-white"
                       onClick={() => nav("/customer/checkout")}
                    >
                        Proceed to Checkout
                        <ArrowRight size={18} />
                    </button>

                    <p className="mt-2 text-center text-xs text-body">
                        Checkout will be available soon.
                    </p>

                    {/* Trust Information */}
                    <div className="mt-6 space-y-4 border-t border-border pt-5">

                        <div className="flex items-center gap-3">
                            <Truck size={20} className="text-brand" />
                            <span className="text-sm text-body">
                                Fast and reliable delivery
                            </span>
                        </div>

                        <div className="flex items-center gap-3">
                            <ShieldCheck size={20} className="text-brand" />
                            <span className="text-sm text-body">
                                Secure shopping experience
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
