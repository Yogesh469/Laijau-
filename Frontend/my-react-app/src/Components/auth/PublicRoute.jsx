
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

const PublicRoute = () => {
    const { isAuthenticated, isLoading } = useSelector(
        (state) => state.auth
    );

    if (isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand border-t-transparent" />
            </div>
        );
    }

    if (isAuthenticated) {
        return <Navigate to="/customer" replace />;
    }

    return <Outlet />;
};

export default PublicRoute;
