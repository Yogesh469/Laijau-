
import API from "./API";

// Get all products
export const GetAllProducts = async () => {
    const response = await API.get("/products");
    return response.data;
};

// Get single product
export const GetSingleProduct = async (id) => {
    const response = await API.get(`/products/${id}`);
    return response.data;
};
