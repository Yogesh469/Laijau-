
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { MailCheck, CircleCheck, CircleX, LoaderCircle } from "lucide-react";

import API from "../../services/api";

const VerifyEmail = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const [status, setStatus] = useState("loading");
    const [message, setMessage] = useState("Verifying your email address...");

    const verificationStarted = useRef(false);

    useEffect(() => {
        const verifyEmail = async () => {
            if (verificationStarted.current) return;

            verificationStarted.current = true;

            const token = searchParams.get("token");

            if (!token) {
                setStatus("error");
                setMessage("Verification token is missing.");
                return;
            }

            try {
                const res = await API.post("/auth/verify-email", {
                    token
                });

                setStatus("success");
                setMessage(
                    res.data.message || "Your email has been verified successfully!"
                );

                setTimeout(() => {
                    navigate("/login");
                }, 2500);

            } catch (error) {
                setStatus("error");
                setMessage(
                    error.response?.data?.message ||
                    "Email verification failed. Please try again."
                );
            }
        };

        verifyEmail();
    }, [searchParams, navigate]);

    return (
        <div className="w-full text-center">

            {/* Icon */}
            <div className="mb-6 flex justify-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-50">

                    {status === "loading" && (
                        <LoaderCircle
                            size={38}
                            className="animate-spin text-brand"
                        />
                    )}

                    {status === "success" && (
                        <CircleCheck size={42} className="text-green-600" />
                    )}

                    {status === "error" && (
                        <CircleX size={42} className="text-red-500" />
                    )}

                </div>
            </div>

            {/* Heading */}
            <div className="mb-6">
                <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-light">
                    Swift Account Security
                </p>

                <h1 className="text-3xl font-bold text-heading sm:text-4xl">
                    {status === "loading" && "Verifying Email"}
                    {status === "success" && "Email Verified!"}
                    {status === "error" && "Verification Failed"}
                </h1>

                <p className="mt-3 text-sm leading-6 text-body">
                    {message}
                </p>
            </div>

            {/* Status */}
            {status === "success" && (
                <div className="rounded-xl bg-green-50 p-4 text-sm text-green-700">
                    Your Swift account is now email verified.
                    Redirecting you to login...
                </div>
            )}

            {status === "error" && (
                <div className="space-y-4">
                    <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
                        Your email could not be verified.
                    </div>

                    <Link
                        to="/login"
                        className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-brand font-semibold text-white transition-all hover:bg-brand-light"
                    >
                        Back to Login
                    </Link>
                </div>
            )}

            {status === "loading" && (
                <p className="text-sm text-body">
                    Please wait while we verify your account.
                </p>
            )}

        </div>
    );
};

export default VerifyEmail;
