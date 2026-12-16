
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import {
    UserRound,
    Mail,
    Phone,
    LockKeyhole,
    Eye,
    EyeOff,
    ArrowRight,
    LoaderCircle
} from "lucide-react";

import API from "../../services/api";

const RegisterSchema = Yup.object({
    name: Yup.string()
        .trim()
        .min(3, "Name must contain at least 3 characters")
        .required("Full name is required"),

    email: Yup.string()
        .email("Enter a valid email address")
        .required("Email is required"),

    phone: Yup.string()
        .matches(/^(?:\+977)?9[6-9]\d{8}$/, "Enter a valid Nepal phone number")
        .required("Phone number is required"),

    password: Yup.string()
        .min(8, "Password must contain at least 8 characters")
        .required("Password is required"),

    confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords do not match")
        .required("Please confirm your password"),

    terms: Yup.boolean()
        .oneOf([true], "You must accept the terms and conditions")
});

const Register = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const navigate = useNavigate();

    const handleRegister = async (values, { setSubmitting, setStatus, resetForm }) => {
        try {
            setStatus(null);

            const { confirmPassword, terms, ...userData } = values;

            const res = await API.post("/auth/register", userData);

            setStatus({
                type: "success",
                message: res.data.message || "Account created successfully!"
            });

            resetForm();

            // Redirect to login after successful registration
            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (error) {
            setStatus({
                type: "error",
                message: error.response?.data?.message ||
                    "Something went wrong. Please try again."
            });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="w-full">

            {/* Heading */}
            <div className="mb-6">
                <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-light">
                    Join Swift today
                </p>

                <h1 className="text-3xl font-bold text-heading sm:text-4xl">
                    Create your account
                </h1>

                <p className="mt-2 text-sm leading-6 text-body">
                    Sign up and discover a simpler way to shop.
                </p>
            </div>

            <Formik
                initialValues={{
                    name: "",
                    email: "",
                    phone: "",
                    password: "",
                    confirmPassword: "",
                    terms: false
                }}
                validationSchema={RegisterSchema}
                onSubmit={handleRegister}
            >
                {({ errors, touched, isSubmitting, status }) => (
                    <Form className="space-y-4">

                        {/* Full Name */}
                        <div>
                            <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-heading">
                                Full name
                            </label>

                            <div className={`flex items-center rounded-xl border bg-white px-4 ${
                                errors.name && touched.name
                                    ? "border-red-500"
                                    : "border-border focus-within:border-brand"
                            }`}>
                                <UserRound size={19} className="shrink-0 text-body" />

                                <Field
                                    id="name"
                                    name="name"
                                    type="text"
                                    placeholder="Enter your full name"
                                    autoComplete="name"
                                    className="h-12 w-full bg-transparent px-3 text-sm outline-none"
                                />
                            </div>

                            {errors.name && touched.name && (
                                <p className="mt-1 text-xs text-red-500">{errors.name}</p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-heading">
                                Email address
                            </label>

                            <div className={`flex items-center rounded-xl border bg-white px-4 ${
                                errors.email && touched.email
                                    ? "border-red-500"
                                    : "border-border focus-within:border-brand"
                            }`}>
                                <Mail size={19} className="shrink-0 text-body" />

                                <Field
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    autoComplete="email"
                                    className="h-12 w-full bg-transparent px-3 text-sm outline-none"
                                />
                            </div>

                            {errors.email && touched.email && (
                                <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                            )}
                        </div>

                        {/* Phone */}
                        <div>
                            <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-heading">
                                Phone number
                            </label>

                            <div className={`flex items-center rounded-xl border bg-white px-4 ${
                                errors.phone && touched.phone
                                    ? "border-red-500"
                                    : "border-border focus-within:border-brand"
                            }`}>
                                <Phone size={19} className="shrink-0 text-body" />

                                <Field
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    placeholder="98XXXXXXXX"
                                    autoComplete="tel"
                                    className="h-12 w-full bg-transparent px-3 text-sm outline-none"
                                />
                            </div>

                            {errors.phone && touched.phone && (
                                <p className="mt-1 text-xs text-red-500">{errors.phone}</p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-heading">
                                Password
                            </label>

                            <div className={`flex items-center rounded-xl border bg-white px-4 ${
                                errors.password && touched.password
                                    ? "border-red-500"
                                    : "border-border focus-within:border-brand"
                            }`}>
                                <LockKeyhole size={19} className="shrink-0 text-body" />

                                <Field
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Create a password"
                                    autoComplete="new-password"
                                    className="h-12 w-full bg-transparent px-3 text-sm outline-none"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    className="text-body hover:text-brand"
                                >
                                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                </button>
                            </div>

                            {errors.password && touched.password && (
                                <p className="mt-1 text-xs text-red-500">{errors.password}</p>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label htmlFor="confirmPassword" className="mb-1.5 block text-sm font-semibold text-heading">
                                Confirm password
                            </label>

                            <div className={`flex items-center rounded-xl border bg-white px-4 ${
                                errors.confirmPassword && touched.confirmPassword
                                    ? "border-red-500"
                                    : "border-border focus-within:border-brand"
                            }`}>
                                <LockKeyhole size={19} className="shrink-0 text-body" />

                                <Field
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="Confirm your password"
                                    autoComplete="new-password"
                                    className="h-12 w-full bg-transparent px-3 text-sm outline-none"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                                    className="text-body hover:text-brand"
                                >
                                    {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                </button>
                            </div>

                            {errors.confirmPassword && touched.confirmPassword && (
                                <p className="mt-1 text-xs text-red-500">{errors.confirmPassword}</p>
                            )}
                        </div>

                        {/* Terms and Conditions */}
                        <div>
                            <label className="flex cursor-pointer items-start gap-2 text-sm text-body">
                                <Field
                                    type="checkbox"
                                    name="terms"
                                    className="mt-1 h-4 w-4 accent-brand"
                                />

                                <span>
                                    I agree to the{" "}
                                    <Link to="/terms" className="font-semibold text-brand hover:underline">
                                        Terms and Conditions
                                    </Link>
                                </span>
                            </label>

                            {errors.terms && touched.terms && (
                                <p className="mt-1 text-xs text-red-500">{errors.terms}</p>
                            )}
                        </div>

                        {/* API Status */}
                        {status && (
                            <div className={`rounded-xl p-3 text-sm ${
                                status.type === "success"
                                    ? "bg-green-50 text-green-700"
                                    : "bg-red-50 text-red-600"
                            }`}>
                                {status.message}
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand font-semibold text-white shadow-md shadow-brand/20 transition-all hover:bg-brand-light disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSubmitting ? (
                                <>
                                    <LoaderCircle size={19} className="animate-spin" />
                                    Creating account...
                                </>
                            ) : (
                                <>
                                    Create account
                                    <ArrowRight size={19} />
                                </>
                            )}
                        </button>

                    </Form>
                )}
            </Formik>

            {/* Login Link */}
            <p className="mt-5 text-center text-sm text-body">
                Already have an account?{" "}
                <Link to="/login" className="font-semibold text-brand hover:text-brand-light">
                    Sign in
                </Link>
            </p>

        </div>
    );
};

export default Register;
