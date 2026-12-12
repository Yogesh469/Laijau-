
import { useState } from "react";
import {  Search,  ShoppingCart,   SlidersHorizontal,  Star,  ArrowUpRight} from "lucide-react";

const Products = () => {
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    const products = [
        {
            id: 1,
            name: "Fresh Red Apples",
            category: "Groceries",
            price: 250,
            oldPrice: 300,
            rating: 4.8,
            image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600",
        },
        {
            id: 2,
            name: "Wireless Headphones",
            category: "Electronics",
            price: 2499,
            oldPrice: 2999,
            rating: 4.7,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
        },
        {
            id: 3,
            name: "Casual Sneakers",
            category: "Fashion",
            price: 1899,
            oldPrice: 2299,
            rating: 4.5,
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
        },
        {
            id: 4,
            name: "Skincare Essentials",
            category: "Beauty",
            price: 799,
            oldPrice: 999,
            rating: 4.6,
            image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600",
        },
        {
            id: 5,
            name: "Modern Table Lamp",
            category: "Household",
            price: 1299,
            oldPrice: 1599,
            rating: 4.4,
            image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
        },
        {
            id: 6,
            name: "Fresh Strawberries",
            category: "Groceries",
            price: 350,
            oldPrice: 400,
            rating: 4.9,
            image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600",
        },
    ];

    const categories = [
        "All",
        "Groceries",
        "Electronics",
        "Fashion",
        "Beauty",
        "Household",
    ];

    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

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

            {/* Search */}
            <section className="flex flex-col gap-4 sm:flex-row">
                <div className="relative flex-1">
                    <Search
                        size={20}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-body"
                    />

                    <input
                        type="text"
                        placeholder="Search for products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="h-14 w-full rounded-xl border border-border bg-white pl-12 pr-4 outline-none transition focus:border-brand"
                    />
                </div>

                <button
                    type="button"
                    title="Filters"
                    aria-label="Filters"
                    className="flex h-14 items-center justify-center gap-2 rounded-xl border border-border bg-white px-6 font-semibold text-heading transition hover:bg-gray-50"
                >
                    <SlidersHorizontal size={20} />
                    Filters
                </button>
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

            {/* Products */}
            <section>
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-heading">
                            {selectedCategory === "All"
                                ? "All Products"
                                : selectedCategory}
                        </h2>

                        <p className="mt-1 text-sm text-body">
                            {filteredProducts.length} products available
                        </p>
                    </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filteredProducts.map((product) => (
                        <div
                            key={product.id}
                            className="group overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                        >
                            {/* Product Image */}
                            <div className="relative h-56 overflow-hidden bg-gray-100">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                                />

                                <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-bold text-heading">
                                    Sale
                                </span>

                                <button
                                    type="button"
                                    title="View product"
                                    aria-label={`View ${product.name}`}
                                    className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand shadow-md transition hover:bg-brand hover:text-white"
                                >
                                    <ArrowUpRight size={20} />
                                </button>
                            </div>

                            {/* Product Information */}
                            <div className="p-5">
                                <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                                    {product.category}
                                </p>

                                <h3 className="mt-2 text-lg font-bold text-heading">
                                    {product.name}
                                </h3>

                                <div className="mt-2 flex items-center gap-1 text-sm text-body">
                                    <Star
                                        size={15}
                                        className="fill-yellow-400 text-yellow-400"
                                    />
                                    {product.rating}
                                </div>

                                <div className="mt-4 flex items-center gap-2">
                                    <span className="text-xl font-bold text-brand">
                                        Rs. {product.price}
                                    </span>

                                    <span className="text-sm text-body line-through">
                                        Rs. {product.oldPrice}
                                    </span>
                                </div>

                                <button
                                    type="button"
                                    className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand font-semibold text-white transition hover:bg-brand-light"
                                >
                                    <ShoppingCart size={18} />
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {filteredProducts.length === 0 && (
                    <div className="rounded-2xl border border-border bg-white py-16 text-center">
                        <Search
                            size={36}
                            className="mx-auto text-body"
                        />

                        <h3 className="mt-4 text-lg font-bold text-heading">
                            No products found
                        </h3>

                        <p className="mt-2 text-sm text-body">
                            Try searching with a different product name or category.
                        </p>

                        <button
                            type="button"
                            onClick={() => {
                                setSearch("");
                                setSelectedCategory("All");
                            }}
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
