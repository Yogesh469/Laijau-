
import { useState } from "react";
import { Link, useParams } from "react-router";
import {
    ArrowLeft,
    ShoppingCart,
    Star,
    Plus,
    Minus,
    Truck,
    ShieldCheck,
    RotateCcw,
    CheckCircle2,
} from "lucide-react";

const ProductDetails = () => {
    const { id } = useParams();
    const [quantity, setQuantity] = useState(1);

    const products = [
        {
            id: 1,
            name: "Fresh Red Apples",
            category: "Groceries",
            price: 250,
            oldPrice: 300,
            rating: 4.8,
            reviews: 124,
            stock: 25,
            image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=1000",
            description:
                "Enjoy fresh, juicy and naturally sweet red apples. Perfect for healthy snacks, fresh juices and everyday nutrition.",
        },
        {
            id: 2,
            name: "Wireless Headphones",
            category: "Electronics",
            price: 2499,
            oldPrice: 2999,
            rating: 4.7,
            reviews: 89,
            stock: 12,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000",
            description:
                "Experience immersive sound with comfortable wireless headphones. Perfect for music, entertainment and everyday use.",
        },
        {
            id: 3,
            name: "Casual Sneakers",
            category: "Fashion",
            price: 1899,
            oldPrice: 2299,
            rating: 4.5,
            reviews: 76,
            stock: 18,
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000",
            description:
                "Comfortable and stylish casual sneakers designed for everyday wear. A great addition to your daily wardrobe.",
        },
        {
            id: 4,
            name: "Skincare Essentials",
            category: "Beauty",
            price: 799,
            oldPrice: 999,
            rating: 4.6,
            reviews: 102,
            stock: 20,
            image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=1000",
            description:
                "A skincare collection for your everyday personal care routine. Keep your skin feeling fresh and refreshed.",
        },
        {
            id: 5,
            name: "Modern Table Lamp",
            category: "Household",
            price: 1299,
            oldPrice: 1599,
            rating: 4.4,
            reviews: 54,
            stock: 8,
            image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=1000",
            description:
                "Give your space a warm and modern look with this elegant table lamp. Ideal for bedrooms and workspaces.",
        },
        {
            id: 6,
            name: "Fresh Strawberries",
            category: "Groceries",
            price: 350,
            oldPrice: 400,
            rating: 4.9,
            reviews: 143,
            stock: 30,
            image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=1000",
            description:
                "Fresh and delicious strawberries, perfect for smoothies, desserts and healthy snacks.",
        },
    ];

    const product = products.find(
        (item) => item.id === Number(id)
    );

    if (!product) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
                <h2 className="text-2xl font-bold text-heading">
                    Product Not Found
                </h2>

                <p className="mt-2 text-body">
                    The product you are looking for does not exist.
                </p>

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

    const discount = Math.round(
        ((product.oldPrice - product.price) / product.oldPrice) * 100
    );

    const increaseQuantity = () => {
        if (quantity < product.stock) {
            setQuantity((previous) => previous + 1);
        }
    };

    const decreaseQuantity = () => {
        if (quantity > 1) {
            setQuantity((previous) => previous - 1);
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
                    <div className="relative overflow-hidden rounded-2xl bg-gray-100">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="h-[350px] w-full object-cover sm:h-[480px]"
                        />

                        <span className="absolute left-5 top-5 rounded-full bg-accent px-4 py-2 text-sm font-bold text-heading">
                            {discount}% OFF
                        </span>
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

                    {/* Rating */}
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                        <div className="flex items-center gap-1 rounded-lg bg-yellow-50 px-3 py-2">
                            <Star
                                size={17}
                                className="fill-yellow-400 text-yellow-400"
                            />

                            <span className="font-bold text-heading">
                                {product.rating}
                            </span>
                        </div>

                        <span className="text-sm text-body">
                            ({product.reviews} reviews)
                        </span>
                    </div>

                    {/* Price */}
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                        <span className="text-3xl font-bold text-brand">
                            Rs. {product.price.toLocaleString("en-IN")}
                        </span>

                        <span className="text-lg text-body line-through">
                            Rs. {product.oldPrice.toLocaleString("en-IN")}
                        </span>

                        <span className="rounded-lg bg-green-100 px-3 py-1 text-sm font-bold text-green-700">
                            Save Rs. {(product.oldPrice - product.price).toLocaleString("en-IN")}
                        </span>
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
                            className="text-green-600"
                        />

                        <span className="text-sm font-semibold text-green-700">
                            {product.stock} items available
                        </span>
                    </div>

                    {/* Quantity Selector */}
                    <div className="mt-7">
                        <p className="mb-3 text-sm font-bold text-heading">
                            Select Quantity
                        </p>

                        <div className="flex w-fit items-center overflow-hidden rounded-xl border border-border bg-white">
                            <button
                                type="button"
                                onClick={decreaseQuantity}
                                disabled={quantity === 1}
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
                                disabled={quantity >= product.stock}
                                aria-label="Increase quantity"
                                className="flex h-12 w-12 items-center justify-center text-heading transition hover:bg-gray-100 disabled:opacity-40"
                            >
                                <Plus size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Add to Cart */}
                    <button
                        type="button"
                        className="mt-7 flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-brand font-bold text-white transition hover:bg-brand-light"
                    >
                        <ShoppingCart size={21} />
                        Add to Cart
                    </button>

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
                        Rs. {(product.price * quantity).toLocaleString("en-IN")}
                    </p>
                </div>
            </section>

        </div>
    );
};

export default ProductDetails;
