
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    user: null,
    isAuthenticated: false,
    isLoading: true
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        loggedInUser: (state, action) => {
            state.user = action.payload;
            state.isAuthenticated = true;
            state.isLoading = false;
        },

        removeUser: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.isLoading = false;
        },

        setLoading: (state, action) => {
            state.isLoading = action.payload;
        }
    }
});

export const { loggedInUser, removeUser, setLoading } = authSlice.actions;

export default authSlice.reducer;
