
import { useEffect } from "react";
import { useDispatch } from "react-redux";

import API from "../../services/api";
import {
    loggedInUser,
    removeUser
} from "../../redux/Features/auth/authSlice";

const AuthInitializer = ({ children }) => {
    const dispatch = useDispatch();

    useEffect(() => {
        const verifyUser = async () => {
            try {
                const res = await API.get("/auth/verify");

                dispatch(loggedInUser(res.data.user));

            } catch (error) {
                dispatch(removeUser());
            }
        };

        verifyUser();
    }, [dispatch]);

    return children;
};

export default AuthInitializer;
