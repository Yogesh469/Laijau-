
import { Link, Outlet, useLocation } from "react-router";
import { motion } from "framer-motion";
import AuthAnimation from "../Components/auth/AuthAnimation";

const AuthLayout = () => {
    const location = useLocation();

    // Check whether the current page is Register
    const isRegister = location.pathname === "/register";

    const layoutTransition = {
        layout: {
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1]
        }
    };

    return (
        <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">

            <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-[1400px] grid-cols-1 overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-2">

                {/* Authentication Form */}
                <motion.div
                    layout
                    transition={layoutTransition}
                    className={`flex flex-col px-6 py-8 sm:px-12 lg:px-16 lg:py-12 ${
                        isRegister ? "order-2" : "order-1"
                    }`}
                >

                    {/* Logo */}
                    <Link to="/" className="mb-12 inline-flex items-center gap-2">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-xl font-bold text-white">
                            S
                        </span>

                        <span className="text-2xl font-bold text-brand">
                            Swift
                        </span>
                    </Link>

                    {/* Login / Register Page */}
                    <div className="flex flex-1 items-center justify-center">
                        <div className="w-full max-w-md">
                            <Outlet />
                        </div>
                    </div>

                    {/* Footer */}
                    <p className="mt-10 text-center text-xs text-body">
                        © {new Date().getFullYear()} Swift. All rights reserved.
                    </p>

                </motion.div>

                {/* Animation Panel */}
                <motion.div
                    layout
                    transition={layoutTransition}
                    className={`hidden p-4 lg:block ${
                        isRegister ? "order-1" : "order-2"
                    }`}
                >
                    <AuthAnimation />
                </motion.div>

            </div>
        </div>
    );
};

export default AuthLayout;
