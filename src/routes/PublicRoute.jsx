import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Faqat tizimga kirmaganlar uchun (login sahifasi)
const PublicRoute = () => {
    const { isAuth } = useAuth();
    const location = useLocation();

    if (isAuth) {
        const from = location.state?.from?.pathname || "/";
        return <Navigate to={from} replace />;
    }

    return <Outlet />;
};

export default PublicRoute;
