import {
    ShoppingBasket,
    Smartphone,
    Shirt,
    Sparkles,
    House,
    ArrowRight
} from "lucide-react";
import { Link } from "react-router"
import heroBg from "../../assets/herobg.jpeg"
import butterfly from "../../assets/butterfly.gif"
import { motion, useAnimation } from "framer-motion";
import { useState } from "react";

const Home = () => {

    const butterflyControls = useAnimation();
    const [isScared, setIsScared] = useState(false);

    const handleButterflyHover = async () => {
        if (isScared) return;

        setIsScared(true);

        await butterflyControls.start({
            x: Math.random() * 180 - 90,
            y: Math.random() * 120 - 60,
            rotate: Math.random() * 40 - 20,
            transition: {
                duration: 0.45,
                ease: "easeOut"
            }
        });

        setIsScared(false);

        butterflyControls.start({
            x: 0,
            y: 0,
            rotate: 0,
            transition: {
                duration: 2,
                ease: "easeInOut"
            }
        });
    };

    const categories = [
        { name: "Groceries", icon: ShoppingBasket },
        { name: "Electronics", icon: Smartphone },
        { name: "Fashion", icon: Shirt },
        { name: "Beauty", icon: Sparkles },
        { name: "Household", icon: House }
    ];

    return (
        <div className="mx-auto max-w-7xl space-y-10">

            {/* Welcome */}
            <section>
                <p className="text-sm font-medium text-body">
                    Welcome to Swift
                </p>

                <h1 className="mt-1 text-2xl font-bold text-heading sm:text-3xl">
                    Everything you need, delivered.
                </h1>

                <p className="mt-2 text-sm text-body">
                    Discover products from stores near you.
                </p>
            </section>

            {/* Promotional Banner */}
            <section
                className="relative isolate overflow-hidden rounded-3xl bg-brand bg-cover bg-center px-6 py-12 text-white sm:px-10 sm:py-16"
                style={{
                    backgroundImage: `url(${heroBg})`
                }}
            >
                {/* Dark overlay */}
                <div className="absolute inset-0 -z-10 bg-brand/60" />


                {/* Flying Bee */}
                <motion.div
                    className="pointer-events-auto absolute right-[15%] top-[15%] z-10 cursor-pointer"
                    animate={butterflyControls}
                    initial={{ x: 0, y: 0, rotate: 0 }}
                    onHoverStart={handleButterflyHover}
                >
                    <img
                        src={butterfly}
                        alt="Flying butterfly"
                        className="h-20 w-20 object-contain sm:h-24 sm:w-24"
                    />
                </motion.div>


                {/* Banner Content */}
                <div className="relative z-20 max-w-lg">

                    <span className="inline-block rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-accent backdrop-blur-sm">
                        EVERYTHING. DELIVERED.
                    </span>

                    <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
                        Your everyday essentials, just a tap away.
                    </h2>

                    <p className="mt-4 max-w-md text-sm leading-6 text-white/90">
                        Shop groceries, fashion, electronics and more from your favourite local stores.
                    </p>

                    <Link
                        to="/customer/products"
                        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 font-semibold text-heading transition hover:bg-yellow-300"
                    >
                        Explore Products
                        <ArrowRight size={18} />
                    </Link>

                </div>
            </section>


            {/* Categories */}
            <section id="categories">

                <div className="mb-5 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-heading">
                            Shop by Category
                        </h2>

                        <p className="mt-1 text-sm text-body">
                            Find exactly what you're looking for.
                        </p>
                    </div>

                    <Link
                        to="/customer/categories"
                        className="flex items-center gap-1 text-sm font-semibold text-brand"
                    >
                        View all
                        <ArrowRight size={16} />
                    </Link>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">

                    {categories.map((category) => {
                        const Icon = category.icon;

                        return (
                            <Link
                                key={category.name}
                                to="/customer/categories"
                                className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
                            >
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-background text-brand">
                                    <Icon size={27} />
                                </div>

                                <span className="text-sm font-semibold text-heading">
                                    {category.name}
                                </span>
                            </Link>
                        );
                    })}

                </div>

            </section>

            {/* Featured Products */}
            <section>

                <div className="mb-5">
                    <h2 className="text-xl font-bold text-heading">
                        Popular Products
                    </h2>

                    <p className="mt-1 text-sm text-body">
                        Discover products customers love.
                    </p>
                </div>

                <div className="rounded-2xl border border-dashed border-border bg-white p-10 text-center">

                    <ShoppingBasket
                        size={40}
                        className="mx-auto text-brand-light"
                    />

                    <h3 className="mt-4 font-semibold text-heading">
                        Products coming soon
                    </h3>

                    <p className="mt-2 text-sm text-body">
                        We'll connect this section to our product database next.
                    </p>

                </div>

            </section>

        </div>
    );
};

export default Home;