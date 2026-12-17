
import API from "./API";

// Get all saved addresses
export const GetAddresses = () => API.get("/addresses");

// Add a new address
export const AddAddress = (addressData) =>
    API.post("/addresses", addressData)

// Update an existing address
export const UpdateAddress = (addressId, addressData) =>
    API.put(`/addresses/${addressId}`, addressData)

// Delete an address
export const DeleteAddress = (addressId) =>
    API.delete(`/addresses/${addressId}`)

// Set default address
export const SetDefaultAddress = (addressId) =>
    API.put(`/addresses/default/${addressId}`)
