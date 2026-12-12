
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";

import {
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    ArrowRight,
    LoaderCircle
} from "lucide-react";

import { loggedInUser } from "../../redux/Features/auth/authSlice.js";
import API from "../../services/api";

const LoginSchema = Yup.object({
    email: Yup.string()
        .email("Enter a valid email address")
        .required("Email is required"),

    password: Yup.string()
        .required("Password is required")
});

const Login = () => {
    const nav = useNavigate();
    const dispatch = useDispatch();

    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async (values, { setSubmitting, setStatus }) => {
        try {
            setStatus(null);

            const res = await API.post("/auth/login", values);
            console.log("Login response:", res.data)

            // Store logged-in user in Redux
            dispatch(loggedInUser(res.data.user));

            setStatus({
                type: "success",
                message: res.data.message || "Login successful!"
            });

            nav("/customer");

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
            <div className="mb-8">
                <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-light">
                    Welcome back
                </p>

                <h1 className="text-3xl font-bold text-heading sm:text-4xl">
                    Sign in to Swift
                </h1>

                <p className="mt-3 text-sm leading-6 text-body">
                    Access your account and get everything you need,
                    delivered to your doorstep.
                </p>
            </div>

            <Formik
                initialValues={{
                    email: "",
                    password: ""
                }}
                validationSchema={LoginSchema}
                onSubmit={handleLogin}
            >
                {({ errors, touched, isSubmitting, status }) => (
                    <Form className="space-y-5">

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm font-semibold text-heading"
                            >
                                Email address
                            </label>

                            <div className={`flex items-center rounded-xl border bg-white px-4 transition-all ${errors.email && touched.email
                                    ? "border-red-500"
                                    : "border-border focus-within:border-brand"
                                }`}>
                                <Mail size={19} className="shrink-0 text-body" />

                                <Field
                                    id="email"
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    autoComplete="email"
                                    className="h-13 w-full bg-transparent px-3 text-sm text-heading outline-none placeholder:text-gray-400"
                                />
                            </div>

                            {errors.email && touched.email && (
                                <p className="mt-1.5 text-xs text-red-500">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="password"
                                className="mb-2 block text-sm font-semibold text-heading"
                            >
                                Password
                            </label>

                            <div className={`flex items-center rounded-xl border bg-white px-4 transition-all ${errors.password && touched.password
                                    ? "border-red-500"
                                    : "border-border focus-within:border-brand"
                                }`}>
                                <LockKeyhole size={19} className="shrink-0 text-body" />

                                <Field
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    className="h-13 w-full bg-transparent px-3 text-sm text-heading outline-none placeholder:text-gray-400"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="text-body transition-colors hover:text-brand"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword
                                        ? <EyeOff size={19} />
                                        : <Eye size={19} />
                                    }
                                </button>
                            </div>

                            {errors.password && touched.password && (
                                <p className="mt-1.5 text-xs text-red-500">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        {/* Backend response */}
                        {status && (
                            <div className={`rounded-xl p-3 text-sm ${status.type === "success"
                                    ? "bg-green-50 text-green-700"
                                    : "bg-red-50 text-red-600"
                                }`}>
                                {status.message}
                            </div>
                        )}

                        {/* Login button */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 font-semibold text-white shadow-md shadow-brand/20 transition-all hover:bg-brand-light disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSubmitting ? (
                                <>
                                    <LoaderCircle size={19} className="animate-spin" />
                                    Signing in...
                                </>
                            ) : (
                                <>
                                    Sign in
                                    <ArrowRight size={19} />
                                </>
                            )}
                        </button>

                    </Form>
                )}
            </Formik>

            {/* Register link */}
            <p className="mt-7 text-center text-sm text-body">
                Don't have an account?{" "}
                <Link
                    to="/register"
                    className="font-semibold text-brand transition-colors hover:text-brand-light"
                >
                    Create account
                </Link>
            </p>

        </div>
    );
};

export default Login;
