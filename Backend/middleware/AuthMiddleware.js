
import jwt from "jsonwebtoken";

const AuthMiddleware = (req, res, next) => {
    try {
        // Get JWT token from cookie
        const token = req.cookies.swift_token;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Authentication required. Please login."
            });
        }

        // Verify JWT token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Store authenticated user information
        req.user = decoded;

        // Allow request to continue
        next();

    } catch (error) {
        console.error("Authentication error:", error);

        return res.status(401).json({
            success: false,
            message: "Invalid or expired token. Please login again."
        });
    }
};

export default AuthMiddleware;
