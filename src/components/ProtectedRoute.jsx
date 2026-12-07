
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute({ allowedRole }) {

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    // Check whether the user is logged in
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // Check whether the user has the required role
    if (allowedRole && role !== allowedRole) {

        if (role === "ADMIN") {
            return <Navigate to="/admin/dashboard" replace />;
        }

        if (role === "STUDENT") {
            return <Navigate to="/student/dashboard" replace />;
        }

        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;
