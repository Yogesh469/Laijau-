
import { Routes, Route, Navigate } from "react-router";

import AuthLayout from "./Layouts/AuthLayout";
import CustomerLayout from "./Layouts/CustomerLayout";

import ProtectedRoute from "./Components/auth/ProtectedRoute";
import PublicRoute from "./Components/auth/PublicRoute";

import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import Home from "./pages/Customer/Home";
import Categories from "./pages/Customer/Categories";
import Products from "./pages/Customer/Products";
import ProductDetails from "./pages/Customer/ProductDetails";
import Orders from "./pages/Customer/Orders";
import Profile from "./pages/Customer/Profile";
import Cart from "./pages/Customer/Cart";
import OrderDetails from "./pages/Customer/OrderDetails";
import Checkout from "./pages/Customer/Checkout";
import VerifyEmail from "./pages/Auth/VerifyEmail";
import ResetPassword from "./pages/Auth/ResetPassword";
import Addresses from "./pages/Customer/Addresses";

// Temporary page until we build the actual page
const ComingSoon = ({ title }) => {
    return (
        <div className="rounded-2xl bg-white p-10 text-center">
            <h1 className="text-2xl font-bold text-heading">
                {title}
            </h1>

            <p className="mt-2 text-body">
                We will build this page in the next development steps.
            </p>
        </div>
    );
};

const App = () => {
    return (
        <Routes>

            {/* Public Authentication Routes */}
            <Route element={<PublicRoute />}>
                <Route element={<AuthLayout />}>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/verify-email" element={<VerifyEmail />} />
                </Route>
            </Route>

            {/* Protected Customer Routes */}
            <Route element={<ProtectedRoute />}>
                <Route path="/customer" element={<CustomerLayout />}>

                    <Route index element={<Home />} />

                    <Route path="categories" element={<Categories />} />

                    <Route path="products" element={<Products />} />

                    <Route path="products/:id" element={<ProductDetails />} />

                    <Route path="cart" element={<Cart />} />

                    <Route path="/customer/orders/:id"  element={<OrderDetails />}   />


                    <Route path="checkout" element={<Checkout />} />

                    <Route path="orders" element={<Orders />} />

                    <Route path="profile" element={<Profile />} />
                    <Route path="addresses" element={<Addresses />} />

                </Route>
            </Route>

            {/* Default Route */}
            <Route path="/" element={<Navigate to="/customer" replace />} />

            <Route path="*" element={<Navigate to="/customer" replace />} />
            <Route path="/reset-password" element={<ResetPassword />} />

        </Routes>
    );
};

export default App;
