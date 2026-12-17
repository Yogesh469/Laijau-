
import mongoose from "mongoose";

// Saved Address Schema
const AddressSchema = new mongoose.Schema({
    label: {
        type: String,
        enum: ["Home", "Office", "Other"],
        default: "Home"
    },

    fullName: {
        type: String,
        required: true,
        trim: true
    },

    phone: {
        type: String,
        required: true,
        trim: true
    },

province: {
    type: String,
    required: true,
    enum: [
        "Koshi",
        "Madhesh",
        "Bagmati",
        "Gandaki",
        "Lumbini",
        "Karnali",
        "Sudurpashchim"
    ]
},

    district: {
        type: String,
        required: true,
        trim: true
    },

    city: {
        type: String,
        required: true,
        trim: true
    },

    street: {
        type: String,
        required: true,
        trim: true
    },

    landmark: {
        type: String,
        default: "",
        trim: true
    },

    isDefault: {
        type: Boolean,
        default: false
    }
});

const UserSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        phone: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        password: {
            type: String,
            required: true,
            minlength: 8
        },

        role: {
            type: String,
            enum: ["customer", "vendor", "rider", "admin"],
            default: "customer"
        },

        // Existing profile address
        address: {
            type: String,
            trim: true,
            default: ""
        },

        // Multiple saved delivery addresses
        addresses: {
            type: [AddressSchema],
            default: []
        },

        isApproved: {
            type: Boolean,
            default: false
        },

        // Email verification
        isEmailVerified: {
            type: Boolean,
            default: false
        },

        emailVerificationToken: {
            type: String,
            default: null
        },

        emailVerificationExpires: {
            type: Date,
            default: null
        },

        // Password reset
        resetPasswordToken: {
            type: String,
            default: null
        },

        resetPasswordExpires: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

const User = mongoose.model("User", UserSchema);

export default User;
