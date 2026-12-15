
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { GetCart } from "../../Services/CartAPI";
import { PlaceOrder } from "../../Services/OrderAPI";

const CheckoutSchema = Yup.object({
    fullName: Yup.string().required("Full name is required"),

    phone: Yup.string()
        .matches(
            /^(\+977)?9[6-9]\d{8}$/,
            "Enter a valid Nepal phone number"
        )
        .required("Phone number is required"),

    province: Yup.string().required("Province is required"),
    district: Yup.string().required("District is required"),
    city: Yup.string().required("City is required"),
    street: Yup.string().required("Street address is required"),
    landmark: Yup.string(),

    paymentMethod: Yup.string()
        .oneOf(["cod"], "Invalid payment method")
        .required("Select a payment method")
});

const Checkout = () => {
    const navigate = useNavigate();

    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch cart
    useEffect(() => {
        const fetchCart = async () => {
            try {
                const response = await GetCart();
                setCartItems(response.cart?.items || []);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load your cart."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchCart();
    }, []);

    // Calculate subtotal
    const subtotal = cartItems.reduce((total, item) => {
        const product = item.product;

        if (!product) return total;

        const price =
            product.discountPrice &&
            product.discountPrice < product.price
                ? product.discountPrice
                : product.price;

        return total + price * item.quantity;
    }, 0);

    const deliveryFee = 0;
    const totalAmount = subtotal + deliveryFee;

    // Place order
    const handlePlaceOrder = async (values, { setSubmitting }) => {
        setError("");

        try {
            const orderData = {
                deliveryAddress: {
                    fullName: values.fullName.trim(),
                    phone: values.phone.trim(),
                    province: values.province.trim(),
                    district: values.district.trim(),
                    city: values.city.trim(),
                    street: values.street.trim(),
                    landmark: values.landmark.trim()
                },
                paymentMethod: values.paymentMethod
            };

            const response = await PlaceOrder(orderData);

            if (response.success && response.order?._id) {
                navigate(`/customer/orders/${response.order._id}`);
            } else {
                setError(response.message || "Failed to place your order.");
            }
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <p className="text-gray-500">Loading checkout...</p>
            </div>
        );
    }

    if (cartItems.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
                <h2 className="text-2xl font-bold text-gray-800">
                    Your cart is empty
                </h2>

                <p className="text-gray-500 mt-2">
                    Add some products before proceeding to checkout.
                </p>

                <button
                    onClick={() => navigate("/customer")}
                    className="mt-6 bg-[#174C38] text-white px-6 py-3 rounded-lg hover:bg-[#43B581] transition"
                >
                    Continue Shopping
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">

            <h1 className="text-3xl font-bold text-[#174C38] mb-8">
                Checkout
            </h1>

            <Formik
                initialValues={{
                    fullName: "",
                    phone: "",
                    province: "",
                    district: "",
                    city: "",
                    street: "",
                    landmark: "",
                    paymentMethod: "cod"
                }}
                validationSchema={CheckoutSchema}
                onSubmit={handlePlaceOrder}
            >
                {({ errors, touched, isSubmitting }) => (
                    <Form className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* Delivery Address */}
                        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">

                            <h2 className="text-xl font-semibold text-gray-800 mb-6">
                                Delivery Address
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                {/* Full Name */}
                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Full Name
                                    </label>

                                    <Field
                                        name="fullName"
                                        placeholder="Enter your full name"
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#43B581]"
                                    />

                                    {errors.fullName && touched.fullName && (
                                        <p className="text-sm text-red-500 mt-1">
                                            {errors.fullName}
                                        </p>
                                    )}
                                </div>

                                {/* Phone */}
                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Phone Number
                                    </label>

                                    <Field
                                        name="phone"
                                        placeholder="98XXXXXXXX"
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#43B581]"
                                    />

                                    {errors.phone && touched.phone && (
                                        <p className="text-sm text-red-500 mt-1">
                                            {errors.phone}
                                        </p>
                                    )}
                                </div>

                                {/* Province */}
                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Province
                                    </label>

                                    <Field
                                        name="province"
                                        placeholder="Enter province"
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#43B581]"
                                    />

                                    {errors.province && touched.province && (
                                        <p className="text-sm text-red-500 mt-1">
                                            {errors.province}
                                        </p>
                                    )}
                                </div>

                                {/* District */}
                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        District
                                    </label>

                                    <Field
                                        name="district"
                                        placeholder="Enter district"
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#43B581]"
                                    />

                                    {errors.district && touched.district && (
                                        <p className="text-sm text-red-500 mt-1">
                                            {errors.district}
                                        </p>
                                    )}
                                </div>

                                {/* City */}
                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        City / Municipality
                                    </label>

                                    <Field
                                        name="city"
                                        placeholder="Enter city"
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#43B581]"
                                    />

                                    {errors.city && touched.city && (
                                        <p className="text-sm text-red-500 mt-1">
                                            {errors.city}
                                        </p>
                                    )}
                                </div>

                                {/* Street */}
                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Street Address
                                    </label>

                                    <Field
                                        name="street"
                                        placeholder="House number, street name"
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#43B581]"
                                    />

                                    {errors.street && touched.street && (
                                        <p className="text-sm text-red-500 mt-1">
                                            {errors.street}
                                        </p>
                                    )}
                                </div>

                                {/* Landmark */}
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium mb-2">
                                        Landmark (Optional)
                                    </label>

                                    <Field
                                        name="landmark"
                                        placeholder="Nearby school, hospital, etc."
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#43B581]"
                                    />
                                </div>

                            </div>

                            {/* Payment Method */}
                            <div className="mt-8">
                                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                                    Payment Method
                                </h2>

                                <label className="flex items-center gap-3 border border-[#43B581] bg-green-50 p-4 rounded-lg cursor-pointer">
                                    <Field
                                        type="radio"
                                        name="paymentMethod"
                                        value="cod"
                                        className="accent-[#174C38]"
                                    />

                                    <div>
                                        <p className="font-medium text-gray-800">
                                            Cash on Delivery
                                        </p>

                                        <p className="text-sm text-gray-500">
                                            Pay when your order arrives.
                                        </p>
                                    </div>
                                </label>

                                {errors.paymentMethod && touched.paymentMethod && (
                                    <p className="text-sm text-red-500 mt-1">
                                        {errors.paymentMethod}
                                    </p>
                                )}
                            </div>

                        </div>

                        {/* Order Summary */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">

                            <h2 className="text-xl font-semibold text-gray-800 mb-6">
                                Order Summary
                            </h2>

                            <div className="space-y-4 max-h-72 overflow-y-auto">

                                {cartItems.map((item) => {
                                    const product = item.product;

                                    if (!product) return null;

                                    const price =
                                        product.discountPrice &&
                                        product.discountPrice < product.price
                                            ? product.discountPrice
                                            : product.price;

                                    const image = Array.isArray(product.images)
                                        ? product.images[0]
                                        : product.images;

                                    return (
                                        <div
                                            key={item.product._id}
                                            className="flex items-center gap-3"
                                        >
                                            <img
                                                src={image}
                                                alt={product.name}
                                                className="w-14 h-14 rounded-lg object-cover bg-gray-100"
                                            />

                                            <div className="flex-1 min-w-0">
                                                <p className="font-medium text-gray-800 truncate">
                                                    {product.name}
                                                </p>

                                                <p className="text-sm text-gray-500">
                                                    Qty: {item.quantity}
                                                </p>
                                            </div>

                                            <p className="font-medium text-gray-800">
                                                Rs. {(price * item.quantity).toLocaleString("en-NP")}
                                            </p>
                                        </div>
                                    );
                                })}

                            </div>

                            <div className="border-t border-gray-200 mt-6 pt-5 space-y-3">

                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal</span>
                                    <span>Rs. {subtotal.toLocaleString("en-NP")}</span>
                                </div>

                                <div className="flex justify-between text-gray-600">
                                    <span>Delivery Fee</span>
                                    <span>Rs. {deliveryFee}</span>
                                </div>

                                <div className="border-t border-gray-200 pt-4 flex justify-between text-lg font-bold text-[#174C38]">
                                    <span>Total</span>
                                    <span>
                                        Rs. {totalAmount.toLocaleString("en-NP")}
                                    </span>
                                </div>

                            </div>

                            {error && (
                                <p className="text-sm text-red-500 mt-4">
                                    {error}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full mt-6 bg-[#174C38] text-white py-3 rounded-lg font-semibold hover:bg-[#43B581] transition disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? "Placing Order..." : "Place Order"}
                            </button>

                            <p className="text-xs text-gray-500 text-center mt-4">
                                Your order will be confirmed after submission.
                            </p>

                        </div>

                    </Form>
                )}
            </Formik>

        </div>
    );
};

export default Checkout;
