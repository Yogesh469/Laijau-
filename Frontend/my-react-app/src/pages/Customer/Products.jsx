
import { useEffect, useState } from "react";
import {
    Search,
    ShoppingCart,
    SlidersHorizontal,
    ArrowUpRight,
    ShoppingBasket
} from "lucide-react";
import { Link } from "react-router";

import { GetAllProducts } from "../../Services/ProductAPI";

const Products = () => {

    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [sortBy, setSortBy] = useState("default");

    // Price Filter States
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const categories = [
        "All",
        "Groceries",
        "Electronics",
        "Fashion",
        "Beauty",
        "Household"
    ];

    // Fetch Products
    useEffect(() => {

        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await GetAllProducts();

                setProducts(data.products || []);

            } catch (error) {
                console.error("Product fetching error:", error);
                setError("Unable to load products. Please try again.");

            } finally {
                setLoading(false);
            }
        };

        fetchProducts();

    }, []);

    // Search, Category and Price Filtering
    const filteredProducts = products.filter((product) => {

        // Search by product name or brand
        const matchesSearch =
            product.name.toLowerCase().includes(search.toLowerCase()) ||
            product.brand?.toLowerCase().includes(search.toLowerCase());

        // Filter by category
        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        // Use discounted price when available
        const productPrice = product.discountPrice ?? product.price;

        // Minimum price filter
        const matchesMinPrice =
            minPrice === "" || productPrice >= Number(minPrice);

        // Maximum price filter
        const matchesMaxPrice =
            maxPrice === "" || productPrice <= Number(maxPrice);

        return (
            matchesSearch &&
            matchesCategory &&
            matchesMinPrice &&
            matchesMaxPrice
        );

    });

    // Sort Products
    const sortedProducts = [...filteredProducts].sort((a, b) => {

        const priceA = a.discountPrice ?? a.price;
        const priceB = b.discountPrice ?? b.price;

        if (sortBy === "lowToHigh") {
            return priceA - priceB;
        }

        if (sortBy === "highToLow") {
            return priceB - priceA;
        }

        if (sortBy === "newest") {
            return new Date(b.createdAt) - new Date(a.createdAt);
        }

        return 0;
    });

    // Clear Filters
    const clearFilters = () => {
        setSearch("");
        setSelectedCategory("All");
        setSortBy("default");
        setMinPrice("");
        setMaxPrice("");
    };

    return (

        <div className="mx-auto max-w-7xl space-y-8">

            {/* Page Heading */}
            <section>
                <p className="text-sm font-semibold uppercase tracking-wider text-brand">
                    Swift Marketplace
                </p>

                <h1 className="mt-2 text-3xl font-bold text-heading sm:text-4xl">
                    Explore Products
                </h1>

                <p className="mt-2 text-body">
                    Discover everyday essentials from your favourite local stores.
                </p>
            </section>

            {/* Search and Sorting */}
            <section className="flex flex-col gap-4 sm:flex-row">

                {/* Search */}
                <div className="relative flex-1">

                    <Search
                        size={20}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-body"
                    />

                    <input
                        type="text"
                        placeholder="Search for products or brands..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="h-14 w-full rounded-xl border border-border bg-white pl-12 pr-4 outline-none transition focus:border-brand"
                    />

                </div>

                {/* Sorting */}
                <div className="relative sm:w-64">

                    <SlidersHorizontal
                        size={19}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-body pointer-events-none"
                    />

                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="h-14 w-full appearance-none rounded-xl border border-border bg-white pl-12 pr-4 font-medium text-heading outline-none transition focus:border-brand"
                    >
                        <option value="default">Sort By: Default</option>
                        <option value="lowToHigh">Price: Low to High</option>
                        <option value="highToLow">Price: High to Low</option>
                        <option value="newest">Newest First</option>
                    </select>

                </div>

            </section>

            {/* Category Filters */}
            <section className="flex flex-wrap gap-3">

                {categories.map((category) => (

                    <button
                        key={category}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                            selectedCategory === category
                                ? "bg-brand text-white shadow-md"
                                : "border border-border bg-white text-body hover:border-brand hover:text-brand"
                        }`}
                    >
                        {category}
                    </button>

                ))}

            </section>

            {/* Price Range Filter */}
            <section className="flex flex-col gap-4 sm:flex-row">

                <input
                    type="number"
                    placeholder="Minimum Price (NPR)"
                    value={minPrice}
                    min="0"
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="h-12 rounded-xl border border-border bg-white px-4 outline-none focus:border-brand"
                />

                <input
                    type="number"
                    placeholder="Maximum Price (NPR)"
                    value={maxPrice}
                    min="0"
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="h-12 rounded-xl border border-border bg-white px-4 outline-none focus:border-brand"
                />

            </section>

            {/* Products Section */}
            <section>

                <div className="mb-6 flex items-center justify-between">

                    <div>
                        <h2 className="text-2xl font-bold text-heading">
                            {selectedCategory === "All"
                                ? "All Products"
                                : selectedCategory}
                        </h2>

                        <p className="mt-1 text-sm text-body">
                            {loading
                                ? "Finding products..."
                                : `${sortedProducts.length} products available`}
                        </p>
                    </div>

                </div>

                {/* Loading Skeleton */}
                {loading && (

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                        {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (

                            <div
                                key={item}
                                className="animate-pulse overflow-hidden rounded-2xl border border-border bg-white"
                            >

                                <div className="h-56 bg-gray-200" />

                                <div className="space-y-3 p-5">
                                    <div className="h-3 w-1/3 rounded bg-gray-200" />
                                    <div className="h-5 w-3/4 rounded bg-gray-200" />
                                    <div className="h-4 w-1/2 rounded bg-gray-200" />
                                    <div className="h-10 rounded-xl bg-gray-200" />
                                </div>

                            </div>

                        ))}

                    </div>

                )}

                {/* Error State */}
                {!loading && error && (

                    <div className="rounded-2xl border border-red-200 bg-red-50 py-16 text-center">

                        <p className="font-medium text-red-600">
                            {error}
                        </p>

                        <button
                            onClick={() => window.location.reload()}
                            className="mt-4 font-semibold text-brand hover:underline"
                        >
                            Try Again
                        </button>

                    </div>

                )}

                {/* Product Grid */}
                {!loading && !error && sortedProducts.length > 0 && (

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                        {sortedProducts.map((product) => (

                            <div
                                key={product._id}
                                className="group overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                            >

                                {/* Product Image */}
                                <Link
                                    to={`/customer/products/${product._id}`}
                                    className="relative block h-56 overflow-hidden bg-gray-100"
                                >

                                    {product.images?.[0] ? (

                                        <img
                                            src={product.images[0]}
                                            alt={product.name}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                                        />

                                    ) : (

                                        <div className="flex h-full items-center justify-center">
                                            <ShoppingBasket
                                                size={45}
                                                className="text-brand-light"
                                            />
                                        </div>

                                    )}

                                    {product.discountPrice != null && (

                                        <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-bold text-heading">
                                            Sale
                                        </span>

                                    )}

                                    <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand shadow-md transition hover:bg-brand hover:text-white">
                                        <ArrowUpRight size={20} />
                                    </span>

                                </Link>

                                {/* Product Information */}
                                <div className="p-5">

                                    <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                                        {product.category}
                                    </p>

                                    <Link
                                        to={`/customer/products/${product._id}`}
                                    >
                                        <h3 className="mt-2 truncate text-lg font-bold text-heading hover:text-brand">
                                            {product.name}
                                        </h3>
                                    </Link>

                                    <p className="mt-1 text-sm text-body">
                                        {product.brand || "Swift Store"}
                                    </p>

                                    {/* Price */}
                                    <div className="mt-4 flex flex-wrap items-center gap-2">

                                        <span className="text-xl font-bold text-brand">
                                            NPR {product.discountPrice ?? product.price}
                                        </span>

                                        {product.discountPrice != null && (

                                            <span className="text-sm text-body line-through">
                                                NPR {product.price}
                                            </span>

                                        )}

                                    </div>

                                    {/* Stock */}
                                    <p className={`mt-2 text-xs font-medium ${
                                        product.stock > 0
                                            ? "text-green-600"
                                            : "text-red-500"
                                    }`}>
                                        {product.stock > 0
                                            ? `${product.stock} items available`
                                            : "Out of Stock"}
                                    </p>

                                    {/* View Product */}
                                    <Link
                                        to={`/customer/products/${product._id}`}
                                        className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand font-semibold text-white transition hover:bg-brand-light"
                                    >
                                        <ShoppingCart size={18} />
                                        View Product
                                    </Link>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

                {/* Empty State */}
                {!loading && !error && sortedProducts.length === 0 && (

                    <div className="rounded-2xl border border-border bg-white py-16 text-center">

                        <Search
                            size={36}
                            className="mx-auto text-body"
                        />

                        <h3 className="mt-4 text-lg font-bold text-heading">
                            No products found
                        </h3>

                        <p className="mt-2 text-sm text-body">
                            Try changing your search or filter criteria.
                        </p>

                        <button
                            type="button"
                            onClick={clearFilters}
                            className="mt-5 font-semibold text-brand hover:underline"
                        >
                            Clear Filters
                        </button>

                    </div>

                )}

            </section>

        </div>
    );
};

export default Products;
