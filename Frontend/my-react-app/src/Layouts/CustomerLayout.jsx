import { Outlet } from "react-router";
import CustomerNavbar from "../Components/customer/CustomerNavbar";
import CustomerSidebar from "../Components/customer/CustomerSidebar";
import CustomerBottomNav from "../Components/customer/CustomerBottomNav";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { GetCart } from "../Services/CartAPI";
import { setCart } from "../redux/Features/Cart/cartSlice.js";


const CustomerLayout = () => {

    const dispatch = useDispatch();

    useEffect(() => {
        const fetchCart = async () => {
            try {
                const data = await GetCart();

                dispatch(setCart(data.cart?.items || []));

            } catch (error) {
                console.error("Cart fetching error:", error);
            }
        };

        fetchCart();
    }, [dispatch]);
    return (
        <div className="min-h-screen bg-background">

            <CustomerNavbar />

            <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-[1440px]">

                <CustomerSidebar />

                <main className="min-w-0 flex-1 px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:pb-8">
                    <Outlet />
                </main>

            </div>

            <CustomerBottomNav />
            

        </div>
    );
};

export default CustomerLayout;