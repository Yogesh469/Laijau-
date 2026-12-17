
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";

import { GetCart } from "../../Services/CartAPI";
import { PlaceOrder } from "../../Services/OrderAPI";
import {
    GetAddresses,
    AddAddress
} from "../../Services/AddressAPI";

const provinces = [
    "Koshi",
    "Madhesh",
    "Bagmati",
    "Gandaki",
    "Lumbini",
    "Karnali",
    "Sudurpashchim"
];

const CheckoutSchema = Yup.object({
    label: Yup.string()
        .oneOf(["Home", "Office", "Other"])
        .required("Select address type"),

    fullName: Yup.string().required("Full name is required"),

    phone: Yup.string()
        .matches(
            /^(\+977)?9[6-9]\d{8}$/,
            "Enter a valid Nepal phone number"
        )
        .required("Phone number is required"),

    province: Yup.string()
        .oneOf(provinces, "Select a valid province")
        .required("Province is required"),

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
    const [addresses, setAddresses] = useState([]);
    const [selectedAddressId, setSelectedAddressId] = useState("");
    const [useNewAddress, setUseNewAddress] = useState(true);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [addressError, setAddressError] = useState("");

    // Fetch cart and saved addresses
    useEffect(() => {
        const fetchCheckoutData = async () => {
            try {
                const cartResponse = await GetCart();
                setCartItems(cartResponse.cart?.items || []);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load your cart."
                );
            } finally {
                setLoading(false);
            }

            try {
                const response = await GetAddresses();

                const savedAddresses =
                    response.addresses ||
                    response.data?.addresses ||
                    [];

                setAddresses(savedAddresses);

                const defaultAddress = savedAddresses.find(
                    (address) => address.isDefault
                );

                if (defaultAddress) {
                    setSelectedAddressId(defaultAddress._id);
                    setUseNewAddress(false);
                } else if (savedAddresses.length > 0) {
                    setSelectedAddressId(savedAddresses[0]._id);
                    setUseNewAddress(false);
                } else {
                    setUseNewAddress(true);
                }
            } catch (error) {
                setAddressError(
                    "Could not load saved addresses. You can enter a new address."
                );
                setUseNewAddress(true);
            }
        };

        fetchCheckoutData();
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
            let deliveryAddress;

            if (useNewAddress) {
                // Save new address first
                const addressData = {
                    label: values.label,
                    fullName: values.fullName.trim(),
                    phone: values.phone.trim(),
                    province: values.province,
                    district: values.district.trim(),
                    city: values.city.trim(),
                    street: values.street.trim(),
                    landmark: values.landmark.trim()
                };

                const saveResponse = await AddAddress(addressData);

                const updatedAddresses =
                    saveResponse.addresses ||
                    saveResponse.data?.addresses ||
                    [];

                setAddresses(updatedAddresses);

                const newlySavedAddress =
                    updatedAddresses[updatedAddresses.length - 1];

                if (newlySavedAddress?._id) {
                    setSelectedAddressId(newlySavedAddress._id);
                }

                // Use the entered address for this order
                deliveryAddress = {
                    fullName: addressData.fullName,
                    phone: addressData.phone,
                    province: addressData.province,
                    district: addressData.district,
                    city: addressData.city,
                    street: addressData.street,
                    landmark: addressData.landmark
                };
            } else {
                // Use selected saved address
                const selectedAddress = addresses.find(
                    (address) => address._id === selectedAddressId
                );

                if (!selectedAddress) {
                    setError("Please select a delivery address.");
                    setSubmitting(false);
                    return;
                }

                deliveryAddress = {
                    fullName: selectedAddress.fullName,
                    phone: selectedAddress.phone,
                    province: selectedAddress.province,
                    district: selectedAddress.district,
                    city: selectedAddress.city,
                    street: selectedAddress.street,
                    landmark: selectedAddress.landmark || ""
                };
            }

            const orderData = {
                deliveryAddress,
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
                error.message ||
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
                    label: "Home",
                    fullName: "",
                    phone: "",
                    province: "",
                    district: "",
                    city: "",
                    street: "",
                    landmark: "",
                    paymentMethod: "cod"
                }}
                validationSchema={
                    useNewAddress
                        ? CheckoutSchema
                        : Yup.object({
                            paymentMethod: Yup.string()
                                .oneOf(["cod"])
                                .required("Select a payment method")
                        })
                }
                onSubmit={handlePlaceOrder}
            >
                {({ errors, touched, isSubmitting }) => (
                    <Form className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* Delivery Address */}
                        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">

                            <h2 className="text-xl font-semibold text-gray-800 mb-6">
                                Delivery Address
                            </h2>

                            {addressError && (
                                <p className="text-sm text-amber-600 mb-4">
                                    {addressError}
                                </p>
                            )}

                            {/* Saved Addresses */}
                            {addresses.length > 0 && (
                                <div className="space-y-4 mb-6">

                                    <h3 className="font-medium text-gray-700">
                                        Choose a saved address
                                    </h3>

                                    {addresses.map((address) => (
                                        <label
                                            key={address._id}
                                            className={`block border rounded-lg p-4 cursor-pointer transition ${
                                                !useNewAddress &&
                                                selectedAddressId === address._id
                                                    ? "border-[#43B581] bg-green-50"
                                                    : "border-gray-200"
                                            }`}
                                        >
                                            <div className="flex items-start gap-3">

                                                <input
                                                    type="radio"
                                                    name="savedAddress"
                                                    checked={
                                                        !useNewAddress &&
                                                        selectedAddressId === address._id
                                                    }
                                                    onChange={() => {
                                                        setSelectedAddressId(address._id);
                                                        setUseNewAddress(false);
                                                        setError("");
                                                    }}
                                                    className="mt-1 accent-[#174C38]"
                                                />

                                                <div className="flex-1">

                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <span className="font-semibold text-gray-800">
                                                            {address.label}
                                                        </span>

                                                        {address.isDefault && (
                                                            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                                                                Default
                                                            </span>
                                                        )}
                                                    </div>

                                                    <p className="text-sm text-gray-700 mt-2">
                                                        {address.fullName}
                                                    </p>

                                                    <p className="text-sm text-gray-500">
                                                        {address.phone}
                                                    </p>

                                                    <p className="text-sm text-gray-500 mt-1">
                                                        {address.street}, {address.city},
                                                        {" "}{address.district}, {address.province}
                                                    </p>

                                                    {address.landmark && (
                                                        <p className="text-sm text-gray-500">
                                                            Landmark: {address.landmark}
                                                        </p>
                                                    )}

                                                </div>
                                            </div>
                                        </label>
                                    ))}

                                </div>
                            )}

                            {/* Add New Address Button */}
                            <button
                                type="button"
                                onClick={() => {
                                    setUseNewAddress(true);
                                    setSelectedAddressId("");
                                    setError("");
                                }}
                                className={`w-full border rounded-lg p-3 font-medium transition ${
                                    useNewAddress
                                        ? "border-[#43B581] bg-green-50 text-[#174C38]"
                                        : "border-gray-300 text-gray-700 hover:border-[#43B581]"
                                }`}
                            >
                                + Add a New Address
                            </button>

                            {/* New Address Form */}
                            {useNewAddress && (
                                <div className="mt-6">

                                    <h3 className="font-semibold text-gray-800 mb-5">
                                        Enter Delivery Details
                                    </h3>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                        {/* Address Label */}
                                        <div>
                                            <label className="block text-sm font-medium mb-2">
                                                Address Type
                                            </label>

                                            <Field
                                                as="select"
                                                name="label"
                                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#43B581]"
                                            >
                                                <option value="Home">Home</option>
                                                <option value="Office">Office</option>
                                                <option value="Other">Other</option>
                                            </Field>
                                        </div>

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
                                                as="select"
                                                name="province"
                                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#43B581]"
                                            >
                                                <option value="">Select Province</option>

                                                {provinces.map((province) => (
                                                    <option key={province} value={province}>
                                                        {province}
                                                    </option>
                                                ))}
                                            </Field>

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

                                    <p className="text-xs text-gray-500 mt-4">
                                        This address will automatically be saved to your account.
                                    </p>

                                </div>
                            )}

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
                                            key={product._id}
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
                                    <span>
                                        Rs. {subtotal.toLocaleString("en-NP")}
                                    </span>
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
