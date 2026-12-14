
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

import {
    ArrowLeft,
    ShoppingCart,
    Plus,
    Minus,
    Truck,
    ShieldCheck,
    RotateCcw,
    CheckCircle2,
    Package
} from "lucide-react";

import { GetSingleProduct } from "../../Services/ProductAPI";
import { useDispatch } from "react-redux";
import { setCart } from "../../redux/Features/Cart/cartSlice.js";
import { GetCart, AddToCart } from "../../Services/CartAPI";

const ProductDetails = () => {
    const dispatch = useDispatch();

    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [retry, setRetry] = useState(0);

    // Cart states
    const [addingToCart, setAddingToCart] = useState(false);
    const [cartMessage, setCartMessage] = useState("");
    const [cartError, setCartError] = useState("");

    // Fetch single product
    useEffect(() => {

        const fetchProduct = async () => {
            try {
                setLoading(true);
                setError("");
                setProduct(null);
                setQuantity(1);

                const data = await GetSingleProduct(id);

                setProduct(data.product);

            } catch (error) {
                console.error("Product fetching error:", error);

                setError(
                    error.response?.status === 404
                        ? "Product not found."
                        : error.response?.data?.message ||
                        "Unable to load product. Please try again."
                );

            } finally {
                setLoading(false);
            }
        };

        fetchProduct();

    }, [id, retry]);

    // Loading Skeleton
    if (loading) {
        return (
            <div className="mx-auto max-w-7xl animate-pulse space-y-8">

                <div className="h-5 w-36 rounded bg-gray-200" />

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">

                    <div className="h-[350px] rounded-3xl bg-gray-200 sm:h-[480px]" />

                    <div className="space-y-5 py-6">
                        <div className="h-4 w-28 rounded bg-gray-200" />
                        <div className="h-10 w-3/4 rounded bg-gray-200" />
                        <div className="h-5 w-32 rounded bg-gray-200" />
                        <div className="h-9 w-40 rounded bg-gray-200" />
                        <div className="h-24 rounded bg-gray-200" />
                        <div className="h-12 w-36 rounded bg-gray-200" />
                        <div className="h-14 rounded-xl bg-gray-200" />
                    </div>

                </div>

            </div>
        );
    }

    // Error / Product Not Found
    if (error || !product) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">

                <Package size={55} className="text-gray-300" />

                <h2 className="mt-5 text-2xl font-bold text-heading">
                    {error === "Product not found."
                        ? "Product Not Found"
                        : "Something Went Wrong"}
                </h2>

                <p className="mt-2 text-body">
                    {error || "The product you are looking for does not exist."}
                </p>

                {error !== "Product not found." && (
                    <button
                        onClick={() => setRetry((prev) => prev + 1)}
                        className="mt-5 rounded-xl bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-light"
                    >
                        Try Again
                    </button>
                )}

                <Link
                    to="/customer/products"
                    className="mt-5 flex items-center gap-2 font-semibold text-brand"
                >
                    <ArrowLeft size={18} />
                    Back to Products
                </Link>

            </div>
        );
    }

    // Actual selling price
    const sellingPrice = product.discountPrice ?? product.price;

    // Check discount
    const hasDiscount =
        product.discountPrice != null &&
        product.discountPrice < product.price;

    const discount = hasDiscount
        ? Math.round(
            ((product.price - product.discountPrice) / product.price) * 100
        )
        : 0;

    const savings = hasDiscount
        ? product.price - product.discountPrice
        : 0;

    const isInStock = product.stock > 0 && product.isAvailable;

    // Quantity handlers
    const increaseQuantity = () => {
        if (quantity < product.stock) {
            setQuantity((previous) => previous + 1);
            setCartMessage("");
            setCartError("");
        }
    };

    const decreaseQuantity = () => {
        if (quantity > 1) {
            setQuantity((previous) => previous - 1);
            setCartMessage("");
            setCartError("");
        }
    };


    const handleAddToCart = async () => {
        try {
            setAddingToCart(true);
            setCartMessage("");
            setCartError("");

            // Add product to backend cart
            await AddToCart(product._id, quantity);

            // Get updated cart
            const data = await GetCart();

            // Update Redux cart
            dispatch(setCart(data.cart?.items || []));

            setCartMessage("Product added to cart successfully!");
            setQuantity(1);

        } catch (error) {
            console.error("Add to cart error:", error);

            setCartError(
                error.response?.data?.message ||
                "Failed to add product to cart."
            );

        } finally {
            setAddingToCart(false);
        }
    };

    return (
        <div className="mx-auto max-w-7xl space-y-8">

            {/* Back Navigation */}
            <Link
                to="/customer/products"
                className="inline-flex items-center gap-2 text-sm font-semibold text-body transition hover:text-brand"
            >
                <ArrowLeft size={18} />
                Back to Products
            </Link>

            {/* Product Details */}
            <section className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">

                {/* Product Image */}
                <div className="overflow-hidden rounded-3xl border border-border bg-white p-3 shadow-sm">

                    <div className="relative flex h-[350px] items-center justify-center overflow-hidden rounded-2xl bg-gray-100 sm:h-[480px]">

                        {product.images?.length > 0 ? (
                            <img
                                src={product.images[0]}
                                alt={product.name}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <Package size={80} className="text-gray-300" />
                        )}

                        {hasDiscount && (
                            <span className="absolute left-5 top-5 rounded-full bg-accent px-4 py-2 text-sm font-bold text-heading">
                                {discount}% OFF
                            </span>
                        )}

                    </div>
                </div>

                {/* Product Information */}
                <div className="flex flex-col justify-center">

                    <p className="text-sm font-bold uppercase tracking-wider text-brand">
                        {product.category}
                    </p>

                    <h1 className="mt-3 text-3xl font-bold text-heading sm:text-4xl">
                        {product.name}
                    </h1>

                    {product.brand && (
                        <p className="mt-2 text-sm text-body">
                            Brand: {product.brand}
                        </p>
                    )}

                    {/* Price */}
                    <div className="mt-7 flex flex-wrap items-center gap-3">

                        <span className="text-3xl font-bold text-brand">
                            Rs. {sellingPrice.toLocaleString("en-IN")}
                        </span>

                        {hasDiscount && (
                            <>
                                <span className="text-lg text-body line-through">
                                    Rs. {product.price.toLocaleString("en-IN")}
                                </span>

                                <span className="rounded-lg bg-green-100 px-3 py-1 text-sm font-bold text-green-700">
                                    Save Rs. {savings.toLocaleString("en-IN")}
                                </span>
                            </>
                        )}

                    </div>

                    {/* Description */}
                    <div className="mt-7 border-t border-border pt-6">

                        <h3 className="font-bold text-heading">
                            Product Description
                        </h3>

                        <p className="mt-3 leading-7 text-body">
                            {product.description}
                        </p>

                    </div>

                    {/* Stock Status */}
                    <div className="mt-6 flex items-center gap-2">

                        <CheckCircle2
                            size={19}
                            className={isInStock ? "text-green-600" : "text-red-500"}
                        />

                        <span className={`text-sm font-semibold ${isInStock ? "text-green-700" : "text-red-600"
                            }`}>
                            {isInStock
                                ? `${product.stock} items available`
                                : "Currently out of stock"}
                        </span>

                    </div>

                    {/* Quantity Selector */}
                    {isInStock && (
                        <div className="mt-7">

                            <p className="mb-3 text-sm font-bold text-heading">
                                Select Quantity
                            </p>

                            <div className="flex w-fit items-center overflow-hidden rounded-xl border border-border bg-white">

                                <button
                                    type="button"
                                    onClick={decreaseQuantity}
                                    disabled={quantity === 1 || addingToCart}
                                    aria-label="Decrease quantity"
                                    className="flex h-12 w-12 items-center justify-center text-heading transition hover:bg-gray-100 disabled:opacity-40"
                                >
                                    <Minus size={18} />
                                </button>

                                <span className="flex h-12 w-14 items-center justify-center border-x border-border font-bold text-heading">
                                    {quantity}
                                </span>

                                <button
                                    type="button"
                                    onClick={increaseQuantity}
                                    disabled={quantity >= product.stock || addingToCart}
                                    aria-label="Increase quantity"
                                    className="flex h-12 w-12 items-center justify-center text-heading transition hover:bg-gray-100 disabled:opacity-40"
                                >
                                    <Plus size={18} />
                                </button>

                            </div>
                        </div>
                    )}

                    {/* Add to Cart */}
                    <button
                        type="button"
                        onClick={handleAddToCart}
                        disabled={!isInStock || addingToCart}
                        className="mt-7 flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-brand font-bold text-white transition hover:bg-brand-light disabled:cursor-not-allowed disabled:bg-gray-400"
                    >
                        <ShoppingCart size={21} />

                        {addingToCart
                            ? "Adding..."
                            : isInStock
                                ? "Add to Cart"
                                : "Out of Stock"}
                    </button>

                    {/* Cart Success Message */}
                    {cartMessage && (
                        <p className="mt-3 text-sm font-semibold text-green-600">
                            {cartMessage}
                        </p>
                    )}

                    {/* Cart Error Message */}
                    {cartError && (
                        <p className="mt-3 text-sm font-semibold text-red-600">
                            {cartError}
                        </p>
                    )}

                    {/* Delivery Information */}
                    <div className="mt-8 grid grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-3">

                        <div className="flex items-center gap-3">
                            <Truck size={23} className="shrink-0 text-brand" />
                            <span className="text-xs font-medium text-body">
                                Fast Delivery
                            </span>
                        </div>

                        <div className="flex items-center gap-3">
                            <ShieldCheck size={23} className="shrink-0 text-brand" />
                            <span className="text-xs font-medium text-body">
                                Secure Payment
                            </span>
                        </div>

                        <div className="flex items-center gap-3">
                            <RotateCcw size={23} className="shrink-0 text-brand" />
                            <span className="text-xs font-medium text-body">
                                Easy Returns
                            </span>
                        </div>

                    </div>

                </div>
            </section>

            {/* Order Summary */}
            {isInStock && (
                <section className="rounded-2xl border border-border bg-white p-6">

                    <div className="flex items-center justify-between">

                        <div>
                            <p className="font-semibold text-heading">
                                Order Summary
                            </p>

                            <p className="mt-1 text-sm text-body">
                                {quantity} × {product.name}
                            </p>
                        </div>

                        <p className="text-xl font-bold text-brand">
                            Rs. {(sellingPrice * quantity).toLocaleString("en-IN")}
                        </p>

                    </div>

                </section>
            )}

        </div>
    );
};

export default ProductDetails;
