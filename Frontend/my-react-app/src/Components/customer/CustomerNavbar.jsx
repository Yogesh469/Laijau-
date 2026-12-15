
import { Link } from "react-router";
import { useSelector } from "react-redux";

import {
    MapPin,
    Search,
    ShoppingCart,
    UserRound
} from "lucide-react";

const CustomerNavbar = () => {

    // Get logged-in user
    const user = useSelector((state) => state.auth.user);

    // Get cart items
    const cartItems = useSelector(
        (state) => state.cart.items || []
    );

    // Calculate total cart quantity
    const cartCount = cartItems.reduce(
        (total, item) => total + (item.quantity || 0),
        0
    );

    return (
        <header className="sticky top-0 z-40 border-b border-border bg-white">
            <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">

                {/* Logo */}
                <Link to="/customer" className="flex shrink-0 items-center gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-xl font-bold text-white">
                        S
                    </span>

                    <span className="text-2xl font-bold text-brand">
                        Swift
                    </span>
                </Link>

                {/* Delivery Location */}
                <button className="hidden items-center gap-2 rounded-xl p-2 text-left transition hover:bg-background sm:flex">
                    <MapPin className="text-brand" size={22} />

                    <div>
                        <p className="text-xs text-body">Deliver to</p>
                        <p className="text-sm font-semibold text-heading">
                            Select your location
                        </p>
                    </div>
                </button>

                {/* Search */}
                <div className="hidden max-w-xl flex-1 items-center rounded-xl border border-border bg-background px-4 md:flex">
                    <Search size={20} className="text-body" />

                    <input
                        type="text"
                        placeholder="Search for products, stores..."
                        className="h-12 w-full bg-transparent px-3 text-sm outline-none"
                    />
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 sm:gap-4">

                    {/* Cart */}
                    <Link to="/customer/cart" className="relative">
                        <ShoppingCart size={23} />

                        {cartCount > 0 && (
                            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-bold text-heading">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                    {/* Profile */}
                    <Link
                        to="/customer/profile"
                        className="flex items-center gap-2 rounded-xl px-2 py-2 transition hover:bg-background"
                    >
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-background text-brand transition hover:bg-brand hover:text-white">
                            {user?.name
                                ? user.name.charAt(0).toUpperCase()
                                : <UserRound size={22} />
                            }
                        </div>

                        <span className="hidden text-sm font-semibold text-heading lg:block">
                            {user?.name || "My Account"}
                        </span>
                    </Link>

                </div>
            </div>
        </header>
    );
};

export default CustomerNavbar;
