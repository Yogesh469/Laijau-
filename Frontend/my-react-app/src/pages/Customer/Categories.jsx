
import {
    ShoppingBasket,
    Smartphone,
    Shirt,
    Sparkles,
    House,
    ArrowUpRight
} from "lucide-react";
import { Link } from "react-router";

const Categories = () => {

    const categories = [
        {
            name: "Groceries",
            description: "Fresh food and daily essentials",
            icon: ShoppingBasket,
            color: "bg-green-100",
            iconColor: "text-green-700"
        },
        {
            name: "Electronics",
            description: "Gadgets and electronic devices",
            icon: Smartphone,
            color: "bg-blue-100",
            iconColor: "text-blue-700"
        },
        {
            name: "Fashion",
            description: "Clothing, shoes and accessories",
            icon: Shirt,
            color: "bg-purple-100",
            iconColor: "text-purple-700"
        },
        {
            name: "Beauty",
            description: "Beauty and personal care",
            icon: Sparkles,
            color: "bg-pink-100",
            iconColor: "text-pink-700"
        },
        {
            name: "Household",
            description: "Everything for your home",
            icon: House,
            color: "bg-yellow-100",
            iconColor: "text-yellow-700"
        }
    ];

    return (
        <div className="mx-auto max-w-7xl space-y-10">

            {/* Heading */}
            <section className="rounded-3xl bg-white p-8 shadow-sm sm:p-10">
                <p className="text-sm font-semibold uppercase tracking-wider text-brand">
                    Explore Swift
                </p>

                <h1 className="mt-3 text-3xl font-bold text-heading sm:text-4xl">
                    What are you looking for today?
                </h1>

                <p className="mt-3 max-w-2xl text-body">
                    Explore our collections and discover everything you need,
                    delivered right to your doorstep.
                </p>
            </section>

            {/* Category Heading */}
            <section>
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-heading">
                        Explore Categories
                    </h2>

                    <p className="mt-2 text-sm text-body">
                        Find your favourite products from different categories.
                    </p>
                </div>

                {/* Category Cards */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">

                    {categories.map((category) => {
                        const Icon = category.icon;

                        return (
                            <Link
                                key={category.name}
                                to="/customer/products"
                                className="group relative flex min-h-64 flex-col justify-between overflow-hidden rounded-3xl border border-border bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-8"
                            >

                                <div className="flex items-start justify-between">

                                    <div className={`flex h-20 w-20 items-center justify-center rounded-3xl ${category.color} ${category.iconColor} transition duration-300 group-hover:scale-110`}>
                                        <Icon size={38} strokeWidth={1.7} />
                                    </div>

                                    <ArrowUpRight
                                        size={23}
                                        className="text-body transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand"
                                    />

                                </div>

                                <div className="mt-8">
                                    <h3 className="text-xl font-bold text-heading sm:text-2xl">
                                        {category.name}
                                    </h3>

                                    <p className="mt-2 text-sm text-body">
                                        {category.description}
                                    </p>

                                </div>

                            </Link>
                        );
                    })}

                </div>
            </section>

        </div>
    );
};

export default Categories;
