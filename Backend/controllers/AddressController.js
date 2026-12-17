
import User from "../models/UserSchema.js";

// Get all saved addresses
export const GetAddresses = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("addresses");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            addresses: user.addresses
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch addresses",
            error: error.message
        });
    }
};


// Add a new address
export const AddAddress = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const {
            label,
            fullName,
            phone,
            province,
            district,
            city,
            street,
            landmark
        } = req.body;

        const isDefault = user.addresses.length === 0;

        user.addresses.push({
            label,
            fullName,
            phone,
            province,
            district,
            city,
            street,
            landmark,
            isDefault
        });

        await user.save();

        return res.status(201).json({
            success: true,
            message: "Address added successfully",
            addresses: user.addresses
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to add address",
            error: error.message
        });
    }
};


// Update an existing address
export const UpdateAddress = async (req, res) => {
    try {
        const { addressId } = req.params;

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const address = user.addresses.id(addressId);

        if (!address) {
            return res.status(404).json({
                success: false,
                message: "Address not found"
            });
        }

        const {
            label,
            fullName,
            phone,
            province,
            district,
            city,
            street,
            landmark
        } = req.body;

        address.label = label;
        address.fullName = fullName;
        address.phone = phone;
        address.province = province;
        address.district = district;
        address.city = city;
        address.street = street;
        address.landmark = landmark;

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Address updated successfully",
            addresses: user.addresses
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to update address",
            error: error.message
        });
    }
};


// Delete an address
export const DeleteAddress = async (req, res) => {
    try {
        const { addressId } = req.params;

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const address = user.addresses.id(addressId);

        if (!address) {
            return res.status(404).json({
                success: false,
                message: "Address not found"
            });
        }

        const wasDefault = address.isDefault;

        user.addresses.pull(addressId);

        // Make another address default if needed
        if (wasDefault && user.addresses.length > 0) {
            user.addresses[0].isDefault = true;
        }

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Address deleted successfully",
            addresses: user.addresses
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to delete address",
            error: error.message
        });
    }
};


// Set default address
export const SetDefaultAddress = async (req, res) => {
    try {
        const { addressId } = req.params;

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const address = user.addresses.id(addressId);

        if (!address) {
            return res.status(404).json({
                success: false,
                message: "Address not found"
            });
        }

        user.addresses.forEach((item) => {
            item.isDefault = item._id.equals(address._id);
        });

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Default address updated successfully",
            addresses: user.addresses
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to set default address",
            error: error.message
        });
    }
};
