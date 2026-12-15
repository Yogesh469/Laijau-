import { NavLink } from "react-router";
import {
    House,
    LayoutGrid,
    Package,
    ShoppingBag,
    UserRound
} from "lucide-react";

const CustomerSidebar = () => {

    const navItems = [
        {
            name: "Home",
            path: "/customer",
            icon: House,
            end: true
        },
        {
            name: "Categories",
            path: "/customer/categories",
            icon: LayoutGrid
        },
        {
            name: "Products",
            path: "/customer/products",
            icon: ShoppingBag
        },
        {
            name: "My Orders",
            path: "/customer/orders",
            icon: Package
        },
        {
            name: "My Profile",
            path: "/customer/profile",
            icon: UserRound
        }
    ];

    return (
        <aside className="hidden w-64 shrink-0 border-r border-border bg-white lg:block ">

            <div className="sticky top-20 p-5">

                <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-body">
                    Menu
                </p>

                <nav className="space-y-2">

                    {navItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                end={item.end}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                                        isActive
                                            ? "bg-brand text-white"
                                            : "text-body hover:bg-background hover:text-brand"
                                    }`
                                }
                            >
                                <Icon size={20} />
                                {item.name}
                            </NavLink>
                        );
                    })}

                </nav>

            </div>
        </aside>
    );
};

export default CustomerSidebar;