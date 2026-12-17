
import { useEffect, useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";

import {
    GetAddresses,
    AddAddress,
    UpdateAddress,
    DeleteAddress,
    SetDefaultAddress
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

const AddressSchema = Yup.object({
    label: Yup.string().required("Address label is required"),
    fullName: Yup.string().required("Full name is required"),
    phone: Yup.string()
        .matches(/^(97|98)\d{8}$/, "Enter a valid Nepali phone number")
        .required("Phone number is required"),
    province: Yup.string().required("Province is required"),
    district: Yup.string().required("District is required"),
    city: Yup.string().required("City is required"),
    street: Yup.string().required("Street is required"),
    landmark: Yup.string()
});

const Addresses = () => {
    const [addresses, setAddresses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [success, setSuccess] = useState("");
    const [editingAddress, setEditingAddress] = useState(null);

    // Fetch saved addresses
    const FetchAddresses = async () => {
        try {
            const response = await GetAddresses();
            setAddresses(response.data.addresses);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load addresses."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        FetchAddresses();
    }, []);

    // Add or Update address
    const HandleSaveAddress = async (values, { resetForm, setSubmitting }) => {
        try {
            let response;

            if (editingAddress) {
                response = await UpdateAddress(editingAddress._id, values);
                setSuccess("Address updated successfully!");
            } else {
                response = await AddAddress(values);
                setSuccess("Address added successfully!");
            }

            setAddresses(response.data.addresses);
            setShowForm(false);
            setEditingAddress(null);
            resetForm();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to save address."
            );
        } finally {
            setSubmitting(false);
        }
    };

    // Open Add Address form
    const HandleAddClick = () => {
        setEditingAddress(null);
        setShowForm(true);
        setError("");
        setSuccess("");
    };

    // Open Edit Address form
    const HandleEditClick = (address) => {
        setEditingAddress(address);
        setShowForm(true);
        setError("");
        setSuccess("");
    };

    // Close form
    const HandleCancel = () => {
        setShowForm(false);
        setEditingAddress(null);
        setError("");
    };

    // Delete address
    const HandleDeleteAddress = async (addressId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this address?"
        );

        if (!confirmDelete) return;

        try {
            const response = await DeleteAddress(addressId);

            setAddresses(response.data.addresses);
            setSuccess("Address deleted successfully!");
            setError("");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to delete address."
            );
        }
    };

    // Set default address
    const HandleSetDefault = async (addressId) => {
        try {
            const response = await SetDefaultAddress(addressId);

            setAddresses(response.data.addresses);
            setSuccess("Default address updated successfully!");
            setError("");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to set default address."
            );
        }
    };

    if (loading) {
        return <div className="p-6">Loading addresses...</div>;
    }

    if (error && addresses.length === 0) {
        return <div className="p-6 text-red-500">{error}</div>;
    }

    return (
        <div className="min-h-screen bg-[#F5F5E9] p-6">
            <div className="mx-auto max-w-5xl">

                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-[#174C38]">
                            My Addresses
                        </h1>
                        <p className="mt-1 text-gray-500">
                            Manage your saved delivery addresses.
                        </p>
                    </div>

                    <button
                        onClick={HandleAddClick}
                        className="rounded-lg bg-[#174C38] px-5 py-3 text-white hover:bg-[#43B581]"
                    >
                        + Add Address
                    </button>
                </div>

                {/* Success Message */}
                {success && (
                    <p className="mb-4 text-sm text-green-600">
                        {success}
                    </p>
                )}

                {/* Error Message */}
                {error && (
                    <p className="mb-4 text-sm text-red-500">
                        {error}
                    </p>
                )}

                {/* Add / Edit Address Form */}
                {showForm && (
                    <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">

                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-xl font-semibold text-[#174C38]">
                                {editingAddress
                                    ? "Edit Address"
                                    : "Add New Address"}
                            </h2>

                            <button
                                onClick={HandleCancel}
                                className="text-sm text-gray-500 hover:text-red-500"
                            >
                                Cancel
                            </button>
                        </div>

                        <Formik
                            enableReinitialize
                            initialValues={{
                                label: editingAddress?.label || "Home",
                                fullName: editingAddress?.fullName || "",
                                phone: editingAddress?.phone || "",
                                province: editingAddress?.province || "",
                                district: editingAddress?.district || "",
                                city: editingAddress?.city || "",
                                street: editingAddress?.street || "",
                                landmark: editingAddress?.landmark || ""
                            }}
                            validationSchema={AddressSchema}
                            onSubmit={HandleSaveAddress}
                        >
                            {({ errors, touched, isSubmitting }) => (
                                <Form className="grid gap-4 sm:grid-cols-2">

                                    {/* Address Label */}
                                    <div>
                                        <label className="mb-1 block text-sm font-medium">
                                            Address Label
                                        </label>

                                        <Field
                                            as="select"
                                            name="label"
                                            className="w-full rounded-lg border p-3"
                                        >
                                            <option value="Home">Home</option>
                                            <option value="Office">Office</option>
                                            <option value="Other">Other</option>
                                        </Field>

                                        {touched.label && errors.label && (
                                            <p className="text-sm text-red-500">
                                                {errors.label}
                                            </p>
                                        )}
                                    </div>

                                    {/* Full Name */}
                                    <div>
                                        <label className="mb-1 block text-sm font-medium">
                                            Full Name
                                        </label>

                                        <Field
                                            name="fullName"
                                            placeholder="Enter full name"
                                            className="w-full rounded-lg border p-3"
                                        />

                                        {touched.fullName && errors.fullName && (
                                            <p className="text-sm text-red-500">
                                                {errors.fullName}
                                            </p>
                                        )}
                                    </div>

                                    {/* Phone */}
                                    <div>
                                        <label className="mb-1 block text-sm font-medium">
                                            Phone Number
                                        </label>

                                        <Field
                                            name="phone"
                                            placeholder="98XXXXXXXX"
                                            className="w-full rounded-lg border p-3"
                                        />

                                        {touched.phone && errors.phone && (
                                            <p className="text-sm text-red-500">
                                                {errors.phone}
                                            </p>
                                        )}
                                    </div>

                                    {/* Province */}
                                    <div>
                                        <label className="mb-1 block text-sm font-medium">
                                            Province
                                        </label>

                                        <Field
                                            as="select"
                                            name="province"
                                            className="w-full rounded-lg border p-3"
                                        >
                                            <option value="">
                                                Select Province
                                            </option>

                                            {provinces.map((province) => (
                                                <option
                                                    key={province}
                                                    value={province}
                                                >
                                                    {province}
                                                </option>
                                            ))}
                                        </Field>

                                        {touched.province && errors.province && (
                                            <p className="text-sm text-red-500">
                                                {errors.province}
                                            </p>
                                        )}
                                    </div>

                                    {/* District */}
                                    <div>
                                        <label className="mb-1 block text-sm font-medium">
                                            District
                                        </label>

                                        <Field
                                            name="district"
                                            placeholder="Enter district"
                                            className="w-full rounded-lg border p-3"
                                        />

                                        {touched.district && errors.district && (
                                            <p className="text-sm text-red-500">
                                                {errors.district}
                                            </p>
                                        )}
                                    </div>

                                    {/* City */}
                                    <div>
                                        <label className="mb-1 block text-sm font-medium">
                                            City
                                        </label>

                                        <Field
                                            name="city"
                                            placeholder="Enter city"
                                            className="w-full rounded-lg border p-3"
                                        />

                                        {touched.city && errors.city && (
                                            <p className="text-sm text-red-500">
                                                {errors.city}
                                            </p>
                                        )}
                                    </div>

                                    {/* Street */}
                                    <div>
                                        <label className="mb-1 block text-sm font-medium">
                                            Street / Area
                                        </label>

                                        <Field
                                            name="street"
                                            placeholder="Enter street or area"
                                            className="w-full rounded-lg border p-3"
                                        />

                                        {touched.street && errors.street && (
                                            <p className="text-sm text-red-500">
                                                {errors.street}
                                            </p>
                                        )}
                                    </div>

                                    {/* Landmark */}
                                    <div>
                                        <label className="mb-1 block text-sm font-medium">
                                            Landmark (Optional)
                                        </label>

                                        <Field
                                            name="landmark"
                                            placeholder="Nearby landmark"
                                            className="w-full rounded-lg border p-3"
                                        />
                                    </div>

                                    {/* Submit */}
                                    <div className="sm:col-span-2">
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="rounded-lg bg-[#174C38] px-6 py-3 text-white hover:bg-[#43B581] disabled:opacity-50"
                                        >
                                            {isSubmitting
                                                ? "Saving..."
                                                : editingAddress
                                                    ? "Update Address"
                                                    : "Save Address"}
                                        </button>
                                    </div>

                                </Form>
                            )}
                        </Formik>
                    </div>
                )}

                {/* Empty State */}
                {addresses.length === 0 ? (
                    <div className="rounded-xl bg-white p-10 text-center shadow-sm">
                        <h2 className="text-lg font-semibold text-gray-800">
                            No addresses saved yet
                        </h2>

                        <p className="mt-2 text-gray-500">
                            Add an address to make your delivery easier.
                        </p>
                    </div>
                ) : (

                    /* Address List */
                    <div className="grid gap-5 sm:grid-cols-2">

                        {addresses.map((address) => (
                            <div
                                key={address._id}
                                className="rounded-xl bg-white p-5 shadow-sm"
                            >

                                <div className="mb-3 flex items-center justify-between">
                                    <h2 className="font-semibold text-[#174C38]">
                                        {address.label}
                                    </h2>

                                    {address.isDefault && (
                                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700">
                                            Default
                                        </span>
                                    )}
                                </div>

                                <p className="font-medium text-gray-800">
                                    {address.fullName}
                                </p>

                                <p className="text-sm text-gray-500">
                                    {address.phone}
                                </p>

                                <p className="mt-3 text-sm text-gray-600">
                                    {address.street}, {address.city},{" "}
                                    {address.district}, {address.province}
                                </p>

                                {address.landmark && (
                                    <p className="mt-1 text-sm text-gray-500">
                                        Landmark: {address.landmark}
                                    </p>
                                )}

                                {/* Address Actions */}
                                <div className="mt-5 flex flex-wrap items-center gap-4 border-t pt-4">

                                    <button
                                        onClick={() => HandleEditClick(address)}
                                        className="font-medium text-[#174C38] hover:text-[#43B581]"
                                    >
                                        Edit
                                    </button>

                                    {!address.isDefault && (
                                        <button
                                            onClick={() => HandleSetDefault(address._id)}
                                            className="font-medium text-blue-600 hover:text-blue-800"
                                        >
                                            Set Default
                                        </button>
                                    )}

                                    <button
                                        onClick={() => HandleDeleteAddress(address._id)}
                                        className="font-medium text-red-500 hover:text-red-700"
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>
                        ))}

                    </div>
                )}

            </div>
        </div>
    );
};

export default Addresses;
