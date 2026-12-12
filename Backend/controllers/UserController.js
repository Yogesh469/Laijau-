
import User from "../models/UserSchema.js";

// Get logged-in customer's profile
export const GetProfile = async (req, res) => {
    try {
        // Find customer using the ID from verified JWT
        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile fetched successfully",
            user
        });

    } catch (error) {
        console.error("Get profile error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


// Update logged-in customer's profile
export const UpdateProfile = async (req, res) => {
    try {
        const { name, email, phone, address } = req.body;

        // Check required fields
        if (!name || !email || !phone || !address) {
            return res.status(400).json({
                success: false,
                message: "All profile fields are required"
            });
        }

        // Check whether email or phone belongs to another user
        const existingUser = await User.findOne({
            _id: { $ne: req.user.id },
            $or: [
                { email: email.toLowerCase().trim() },
                { phone: phone.trim() }
            ]
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email or phone number already in use"
            });
        }

        // Update customer's profile
        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            {
                name: name.trim(),
                email: email.toLowerCase().trim(),
                phone: phone.trim(),
                address: address.trim()
            },
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user: updatedUser
        });

    } catch (error) {
        console.error("Update profile error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};
