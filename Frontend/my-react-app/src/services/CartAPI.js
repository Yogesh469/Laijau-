
import API from "./API";

// Get customer's cart
export const GetCart = async () => {
    const response = await API.get("/cart");
    return response.data;
};

// Add product to cart
export const AddToCart = async (productId, quantity) => {
    const response = await API.post("/cart", {
        productId,
        quantity
    });

    return response.data;
};

// Update product quantity
export const UpdateCartQuantity = async (productId, quantity) => {
    const response = await API.put("/cart", {
        productId,
        quantity
    });

    return response.data;
};

// Remove product from cart
export const RemoveFromCart = async (productId) => {
    const response = await API.delete(`/cart/${productId}`);

    return response.data;
};
