
import API from "./API";

// Place a new order
export const PlaceOrder = async (orderData) => {
    const response = await API.post("/orders", orderData);
    return response.data;
};

// Get customer's orders
export const GetMyOrders = async () => {
    const response = await API.get("/orders");
    return response.data;
};

// Get single order details
export const GetSingleOrder = async (orderId) => {
    const response = await API.get(`/orders/${orderId}`);
    return response.data;
};

// Cancel customer order
export const CancelOrder = async (orderId) => {
    const response = await API.put(`/orders/${orderId}/cancel`);
    return response.data;
};
