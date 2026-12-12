import { NavLink } from "react-router";
import {  House,  LayoutGrid,  ShoppingCart,  Package,  UserRound} from "lucide-react";

const CustomerBottomNav = () => {

    const navItems = [
        { name: "Home", path: "/customer", icon: House, end: true },
        { name: "Categories", path: "/customer/categories", icon: LayoutGrid },
        { name: "Cart", path: "/customer/cart", icon: ShoppingCart },
        { name: "Orders", path: "/customer/orders", icon: Package },
        { name: "Profile", path: "/customer/profile", icon: UserRound }
    ];

    return (
        <nav className="fixed bottom-0 left-0 z-50 flex w-full justify-around border-t border-border bg-white px-2 py-3 lg:hidden">

            {navItems.map((item) => {
                const Icon = item.icon;

                return (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        end={item.end}
                        className={({ isActive }) =>
                            `flex flex-col items-center gap-1 text-xs transition ${
                                isActive ? "font-semibold text-brand" : "text-body"
                            }`
                        }
                    >
                        <Icon size={21} />
                        {item.name}
                    </NavLink>
                );
            })}

        </nav>
    );
};

export default CustomerBottomNav;