
import { useEffect, useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";

import API from "../../services/API";
import ProfileSkeleton from "../../Components/ProfileSkeleton";

import { removeUser } from "../../redux/Features/auth/authSlice.js";

import {
    UserRound,
    Mail,
    Phone,
    MapPin,
    ShieldCheck,
    LockKeyhole,
    Pencil,
    Save,
    X,
    LogOut,
    CalendarDays,
    CheckCircle2,
    Camera,
    Eye,
    EyeOff
} from "lucide-react";

const ProfileSchema = Yup.object({
    name: Yup.string()
        .trim()
        .min(3, "Name must be at least 3 characters")
        .required("Name is required"),

    email: Yup.string()
        .email("Enter a valid email address")
        .required("Email is required"),

    phone: Yup.string()
        .matches(
            /^(?:\+977)?9[6-9]\d{8}$/,
            "Enter a valid Nepal phone number"
        )
        .required("Phone number is required"),

    address: Yup.string()
        .trim()
        .required("Delivery address is required")
});

const PasswordSchema = Yup.object({
    currentPassword: Yup.string()
        .required("Current password is required"),

    newPassword: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .required("New password is required"),

    confirmPassword: Yup.string()
        .oneOf([Yup.ref("newPassword")], "Passwords do not match")
        .required("Please confirm your new password")
});

const Profile = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [isEditing, setIsEditing] = useState(false);
    const [profile, setProfile] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [showChangePassword, setShowChangePassword] = useState(false);

    const [showPasswords, setShowPasswords] = useState({
        current: false,
        new: false,
        confirm: false
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch customer profile
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await API.get("/auth/profile");
                setProfile(response.data.user);

            } catch (error) {
                console.error("Fetch profile error:", error);

                setError(
                    error.response?.data?.message ||
                    "Unable to load your profile"
                );
            } finally {
                setIsLoading(false);
            }
        };

        fetchProfile();
    }, []);

    // Update customer profile
    const handleSave = async (values) => {
        try {
            setError("");
            setSuccess("");

            const response = await API.put("/auth/profile", values);

            setProfile(response.data.user);
            setIsEditing(false);
            setSuccess("Profile updated successfully!");

        } catch (error) {
            console.error("Update profile error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to update your profile"
            );
        }
    };

    // Change customer password
    const handleChangePassword = async (values, { resetForm }) => {
        try {
            setError("");
            setSuccess("");

            const response = await API.put("/auth/change-password", {
                currentPassword: values.currentPassword,
                newPassword: values.newPassword
            });

            setSuccess(response.data.message);
            setShowChangePassword(false);
            setShowPasswords({
                current: false,
                new: false,
                confirm: false
            });

            resetForm();

        } catch (error) {
            console.error("Change password error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to change password"
            );
        }
    };

    // Logout customer
    const handleLogout = async () => {
        try {
            setIsLoggingOut(true);
            setError("");

            await API.post("/auth/logout");

            dispatch(removeUser());
            navigate("/login", { replace: true });

        } catch (error) {
            console.error("Logout error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to logout. Please try again."
            );

            setIsLoggingOut(false);
        }
    };

    // Loading state
    if (isLoading) {
        return <ProfileSkeleton />;
    }

    // Error state
    if (!profile) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-background px-4">
                <p className="text-sm text-red-500">
                    {error || "Profile not found"}
                </p>

                <button
                    onClick={() => window.location.reload()}
                    className="rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background px-4 py-6 sm:px-6 lg:px-8">

            <div className="mx-auto max-w-6xl">

                {/* Page Heading */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-heading sm:text-3xl">
                        My Profile
                    </h1>

                    <p className="mt-2 text-sm text-body">
                        Manage your personal information and account settings.
                    </p>
                </div>

                {/* Profile Header */}
                <div className="mb-8 overflow-hidden rounded-3xl bg-brand shadow-sm">

                    <div className="p-6 sm:p-8">

                        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">

                            {/* Profile Avatar */}
                            <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-4 border-white/30 bg-white text-3xl font-bold text-brand">
                                {profile.name.charAt(0).toUpperCase()}

                                <button
                                    type="button"
                                    title="Change profile picture"
                                    className="absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-brand bg-accent text-brand transition hover:bg-yellow-300"
                                >
                                    <Camera size={17} />
                                </button>
                            </div>

                            {/* Profile Information */}
                            <div className="flex-1">
                                <h2 className="text-2xl font-bold text-white">
                                    {profile.name}
                                </h2>

                                <p className="mt-1 text-sm text-white/75">
                                    {profile.email}
                                </p>

                                <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white">
                                    <CheckCircle2 size={14} />
                                    Customer Account
                                </div>
                            </div>

                            {!isEditing && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSuccess("");
                                        setError("");
                                        setIsEditing(true);
                                    }}
                                    className="flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-brand transition hover:bg-accent"
                                >
                                    <Pencil size={16} />
                                    Edit Profile
                                </button>
                            )}

                        </div>
                    </div>
                </div>

                {/* Success and Error Messages */}
                {success && (
                    <div className="mb-5 rounded-xl bg-green-50 p-4 text-sm font-medium text-green-700">
                        {success}
                    </div>
                )}

                {error && (
                    <div className="mb-5 rounded-xl bg-red-50 p-4 text-sm font-medium text-red-600">
                        {error}
                    </div>
                )}

                {/* Main Content */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

                    {/* Personal Information */}
                    <div className="rounded-3xl border border-border bg-white p-6 shadow-sm lg:col-span-2 sm:p-8">

                        <div className="mb-7 flex items-center justify-between">
                            <div>
                                <h3 className="text-xl font-bold text-heading">
                                    Personal Information
                                </h3>

                                <p className="mt-1 text-sm text-body">
                                    Your basic account information.
                                </p>
                            </div>

                            <UserRound size={24} className="text-brand" />
                        </div>

                        <Formik
                            initialValues={{
                                name: profile.name || "",
                                email: profile.email || "",
                                phone: profile.phone || "",
                                address: profile.address || ""
                            }}
                            enableReinitialize
                            validationSchema={ProfileSchema}
                            onSubmit={handleSave}
                        >
                            {({
                                errors,
                                touched,
                                isSubmitting,
                                resetForm
                            }) => (
                                <Form>

                                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                                        {/* Full Name */}
                                        <div>
                                            <label className="mb-2 block text-sm font-semibold text-heading">
                                                Full Name
                                            </label>

                                            <div className="relative">
                                                <UserRound
                                                    size={18}
                                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-body"
                                                />

                                                <Field
                                                    type="text"
                                                    name="name"
                                                    disabled={!isEditing}
                                                    className="w-full rounded-xl border border-border bg-background py-3 pl-11 pr-4 text-sm text-heading outline-none transition focus:border-brand disabled:cursor-not-allowed"
                                                />
                                            </div>

                                            {touched.name && errors.name && (
                                                <p className="mt-1 text-xs text-red-500">
                                                    {errors.name}
                                                </p>
                                            )}
                                        </div>

                                        {/* Email */}
                                        <div>
                                            <label className="mb-2 block text-sm font-semibold text-heading">
                                                Email Address
                                            </label>

                                            <div className="relative">
                                                <Mail
                                                    size={18}
                                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-body"
                                                />

                                                <Field
                                                    type="email"
                                                    name="email"
                                                    disabled={!isEditing}
                                                    className="w-full rounded-xl border border-border bg-background py-3 pl-11 pr-4 text-sm text-heading outline-none transition focus:border-brand disabled:cursor-not-allowed"
                                                />
                                            </div>

                                            {touched.email && errors.email && (
                                                <p className="mt-1 text-xs text-red-500">
                                                    {errors.email}
                                                </p>
                                            )}
                                        </div>

                                        {/* Phone */}
                                        <div>
                                            <label className="mb-2 block text-sm font-semibold text-heading">
                                                Phone Number
                                            </label>

                                            <div className="relative">
                                                <Phone
                                                    size={18}
                                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-body"
                                                />

                                                <Field
                                                    type="tel"
                                                    name="phone"
                                                    disabled={!isEditing}
                                                    className="w-full rounded-xl border border-border bg-background py-3 pl-11 pr-4 text-sm text-heading outline-none transition focus:border-brand disabled:cursor-not-allowed"
                                                />
                                            </div>

                                            {touched.phone && errors.phone && (
                                                <p className="mt-1 text-xs text-red-500">
                                                    {errors.phone}
                                                </p>
                                            )}
                                        </div>

                                        {/* Address */}
                                        <div>
                                            <label className="mb-2 block text-sm font-semibold text-heading">
                                                Delivery Address
                                            </label>

                                            <div className="relative">
                                                <MapPin
                                                    size={18}
                                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-body"
                                                />

                                                <Field
                                                    type="text"
                                                    name="address"
                                                    disabled={!isEditing}
                                                    className="w-full rounded-xl border border-border bg-background py-3 pl-11 pr-4 text-sm text-heading outline-none transition focus:border-brand disabled:cursor-not-allowed"
                                                />
                                            </div>

                                            {touched.address && errors.address && (
                                                <p className="mt-1 text-xs text-red-500">
                                                    {errors.address}
                                                </p>
                                            )}
                                        </div>

                                    </div>

                                    {/* Form Actions */}
                                    {isEditing && (
                                        <div className="mt-7 flex flex-wrap gap-3">

                                            <button
                                                type="submit"
                                                disabled={isSubmitting}
                                                className="flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-light disabled:opacity-60"
                                            >
                                                <Save size={17} />
                                                {isSubmitting ? "Saving..." : "Save Changes"}
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    resetForm();
                                                    setError("");
                                                    setIsEditing(false);
                                                }}
                                                className="flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold text-body transition hover:bg-background"
                                            >
                                                <X size={17} />
                                                Cancel
                                            </button>

                                        </div>
                                    )}

                                </Form>
                            )}
                        </Formik>
                    </div>

                    {/* Account Settings */}
                    <div className="space-y-6">

                        {/* Account Details */}
                        <div className="rounded-3xl border border-border bg-white p-6 shadow-sm">

                            <h3 className="mb-6 text-lg font-bold text-heading">
                                Account Details
                            </h3>

                            <div className="space-y-5">

                                <div className="flex items-start gap-3">
                                    <div className="rounded-xl bg-green-50 p-3 text-brand">
                                        <ShieldCheck size={20} />
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-heading">
                                            Account Status
                                        </p>

                                        <p className="mt-1 text-xs text-green-600">
                                            Active
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="rounded-xl bg-yellow-50 p-3 text-yellow-600">
                                        <CalendarDays size={20} />
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-heading">
                                            Member Since
                                        </p>

                                        <p className="mt-1 text-xs text-body">
                                            {profile.createdAt
                                                ? new Date(profile.createdAt).toLocaleDateString(
                                                    "en-US",
                                                    {
                                                        month: "long",
                                                        year: "numeric"
                                                    }
                                                )
                                                : "Not available"}
                                        </p>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* Security */}
                        <div className="rounded-3xl border border-border bg-white p-6 shadow-sm">

                            <div className="mb-4 flex items-center gap-3">
                                <div className="rounded-xl bg-background p-3 text-brand">
                                    <LockKeyhole size={20} />
                                </div>

                                <div>
                                    <h3 className="text-lg font-bold text-heading">
                                        Security
                                    </h3>

                                    <p className="text-xs text-body">
                                        Keep your account secure.
                                    </p>
                                </div>
                            </div>

                            {!showChangePassword ? (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSuccess("");
                                        setError("");
                                        setShowChangePassword(true);
                                    }}
                                    className="flex w-full items-center justify-between rounded-xl border border-border px-4 py-3 text-sm font-semibold text-heading transition hover:border-brand hover:bg-background"
                                >
                                    Change Password
                                    <Pencil size={16} />
                                </button>
                            ) : (
                                <Formik
                                    initialValues={{
                                        currentPassword: "",
                                        newPassword: "",
                                        confirmPassword: ""
                                    }}
                                    validationSchema={PasswordSchema}
                                    onSubmit={handleChangePassword}
                                >
                                    {({
                                        errors,
                                        touched,
                                        isSubmitting
                                    }) => (
                                        <Form className="space-y-4">

                                            {/* Current Password */}
                                            <div>
                                                <label className="mb-2 block text-sm font-semibold text-heading">
                                                    Current Password
                                                </label>

                                                <div className="relative">
                                                    <Field
                                                        type={showPasswords.current ? "text" : "password"}
                                                        name="currentPassword"
                                                        placeholder="Enter current password"
                                                        className="w-full rounded-xl border border-border bg-background px-4 py-3 pr-11 text-sm text-heading outline-none focus:border-brand"
                                                    />

                                                    <button
                                                        type="button"
                                                        onClick={() => setShowPasswords({
                                                            ...showPasswords,
                                                            current: !showPasswords.current
                                                        })}
                                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-body"
                                                    >
                                                        {showPasswords.current
                                                            ? <EyeOff size={18} />
                                                            : <Eye size={18} />
                                                        }
                                                    </button>
                                                </div>

                                                {touched.currentPassword && errors.currentPassword && (
                                                    <p className="mt-1 text-xs text-red-500">
                                                        {errors.currentPassword}
                                                    </p>
                                                )}
                                            </div>

                                            {/* New Password */}
                                            <div>
                                                <label className="mb-2 block text-sm font-semibold text-heading">
                                                    New Password
                                                </label>

                                                <div className="relative">
                                                    <Field
                                                        type={showPasswords.new ? "text" : "password"}
                                                        name="newPassword"
                                                        placeholder="Enter new password"
                                                        className="w-full rounded-xl border border-border bg-background px-4 py-3 pr-11 text-sm text-heading outline-none focus:border-brand"
                                                    />

                                                    <button
                                                        type="button"
                                                        onClick={() => setShowPasswords({
                                                            ...showPasswords,
                                                            new: !showPasswords.new
                                                        })}
                                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-body"
                                                    >
                                                        {showPasswords.new
                                                            ? <EyeOff size={18} />
                                                            : <Eye size={18} />
                                                        }
                                                    </button>
                                                </div>

                                                {touched.newPassword && errors.newPassword && (
                                                    <p className="mt-1 text-xs text-red-500">
                                                        {errors.newPassword}
                                                    </p>
                                                )}
                                            </div>

                                            {/* Confirm New Password */}
                                            <div>
                                                <label className="mb-2 block text-sm font-semibold text-heading">
                                                    Confirm New Password
                                                </label>

                                                <div className="relative">
                                                    <Field
                                                        type={showPasswords.confirm ? "text" : "password"}
                                                        name="confirmPassword"
                                                        placeholder="Confirm new password"
                                                        className="w-full rounded-xl border border-border bg-background px-4 py-3 pr-11 text-sm text-heading outline-none focus:border-brand"
                                                    />

                                                    <button
                                                        type="button"
                                                        onClick={() => setShowPasswords({
                                                            ...showPasswords,
                                                            confirm: !showPasswords.confirm
                                                        })}
                                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-body"
                                                    >
                                                        {showPasswords.confirm
                                                            ? <EyeOff size={18} />
                                                            : <Eye size={18} />
                                                        }
                                                    </button>
                                                </div>

                                                {touched.confirmPassword && errors.confirmPassword && (
                                                    <p className="mt-1 text-xs text-red-500">
                                                        {errors.confirmPassword}
                                                    </p>
                                                )}
                                            </div>

                                            {/* Form Actions */}
                                            <div className="flex flex-wrap gap-2 pt-2">

                                                <button
                                                    type="submit"
                                                    disabled={isSubmitting}
                                                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-light disabled:opacity-60"
                                                >
                                                    <Save size={16} />
                                                    {isSubmitting ? "Updating..." : "Update Password"}
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setShowChangePassword(false);
                                                        setShowPasswords({
                                                            current: false,
                                                            new: false,
                                                            confirm: false
                                                        });
                                                        setError("");
                                                    }}
                                                    className="flex items-center justify-center rounded-xl border border-border px-4 py-3 text-sm font-semibold text-body transition hover:bg-background"
                                                >
                                                    <X size={17} />
                                                </button>

                                            </div>

                                        </Form>
                                    )}
                                </Formik>
                            )}
                        </div>

                    </div>
                </div>

                {/* Logout */}
                <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-3xl border border-red-100 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">

                    <div>
                        <h3 className="font-bold text-heading">
                            Sign out of your account
                        </h3>

                        <p className="mt-1 text-sm text-body">
                            You can sign in again anytime.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleLogout}
                        disabled={isLoggingOut}
                        className="flex items-center gap-2 rounded-xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <LogOut size={17} />
                        {isLoggingOut ? "Logging out..." : "Logout"}
                    </button>

                </div>

            </div>
        </div>
    );
};

export default Profile;
