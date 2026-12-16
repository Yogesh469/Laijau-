
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { LockKeyhole, Eye, EyeOff, ArrowLeft } from "lucide-react";
import API from "../../services/api";

const ResetPassword = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const token = searchParams.get("token");

    const [status, setStatus] = useState({
        type: "",
        message: ""
    });

    const validationSchema = Yup.object({
        newPassword: Yup.string()
            .min(8, "Password must be at least 8 characters")
            .required("New password is required"),

        confirmPassword: Yup.string()
            .oneOf([Yup.ref("newPassword")], "Passwords must match")
            .required("Please confirm your password")
    });

    const handleSubmit = async (values, { setSubmitting }) => {
        try {
            setStatus({ type: "", message: "" });

            const response = await API.post("/auth/reset-password", {
                token,
                newPassword: values.newPassword
            });

            setStatus({
                type: "success",
                message: response.data.message
            });

            setTimeout(() => {
                navigate("/login");
            }, 2000);

        } catch (error) {
            setStatus({
                type: "error",
                message: error.response?.data?.message || "Unable to reset password."
            });
        } finally {
            setSubmitting(false);
        }
    };

    if (!token) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background p-6">
                <div className="bg-white p-8 rounded-2xl text-center shadow-sm max-w-md w-full">
                    <h2 className="text-xl font-bold text-heading">
                        Invalid Reset Link
                    </h2>

                    <p className="text-body mt-3">
                        The password reset link is missing or invalid.
                    </p>

                    <Link
                        to="/login"
                        className="inline-block mt-6 text-brand font-semibold"
                    >
                        Back to Login
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-6">

            <div className="bg-white rounded-2xl shadow-sm p-8 w-full max-w-md">

                <div className="w-14 h-14 bg-brand/10 rounded-xl flex items-center justify-center mb-6">
                    <LockKeyhole size={28} className="text-brand" />
                </div>

                <h1 className="text-2xl font-bold text-heading">
                    Reset Your Password
                </h1>

                <p className="text-body mt-2 mb-7">
                    Create a new password for your Swift account.
                </p>

                {status.message && (
                    <div className={`p-3 rounded-lg mb-5 text-sm ${
                        status.type === "success"
                            ? "bg-green-50 text-green-700"
                            : "bg-red-50 text-red-600"
                    }`}>
                        {status.message}
                    </div>
                )}

                <Formik
                    initialValues={{
                        newPassword: "",
                        confirmPassword: ""
                    }}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    {({ errors, touched, isSubmitting }) => (
                        <Form className="space-y-5">

                            {/* New Password */}
                            <div>
                                <label className="block text-sm font-medium text-heading mb-2">
                                    New Password
                                </label>

                                <div className="relative">
                                    <Field
                                        type={showPassword ? "text" : "password"}
                                        name="newPassword"
                                        placeholder="Enter new password"
                                        className="w-full border border-border rounded-xl px-4 py-3 pr-12 outline-none focus:border-brand"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-body"
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>

                                {touched.newPassword && errors.newPassword && (
                                    <p className="text-red-500 text-xs mt-1">
                                        {errors.newPassword}
                                    </p>
                                )}
                            </div>

                            {/* Confirm Password */}
                            <div>
                                <label className="block text-sm font-medium text-heading mb-2">
                                    Confirm Password
                                </label>

                                <div className="relative">
                                    <Field
                                        type={showConfirmPassword ? "text" : "password"}
                                        name="confirmPassword"
                                        placeholder="Confirm new password"
                                        className="w-full border border-border rounded-xl px-4 py-3 pr-12 outline-none focus:border-brand"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-body"
                                    >
                                        {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>

                                {touched.confirmPassword && errors.confirmPassword && (
                                    <p className="text-red-500 text-xs mt-1">
                                        {errors.confirmPassword}
                                    </p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting || status.type === "success"}
                                className="w-full bg-brand text-white py-3 rounded-xl font-semibold hover:bg-brand-light transition disabled:opacity-60"
                            >
                                {isSubmitting ? "Resetting..." : "Reset Password"}
                            </button>

                        </Form>
                    )}
                </Formik>

                <Link
                    to="/login"
                    className="flex items-center justify-center gap-2 text-sm text-body mt-6 hover:text-brand"
                >
                    <ArrowLeft size={16} />
                    Back to Login
                </Link>

            </div>
        </div>
    );
};

export default ResetPassword;
