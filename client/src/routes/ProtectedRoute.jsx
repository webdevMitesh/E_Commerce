import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";

function ProtectedRoute({ children, role }) {
    const { user, token } = useSelector((state) => state.auth);
    const location = useLocation();

    // If token exists but user not loaded yet
    if (token && !user) {
        return (
            <div style={{ color: "white", textAlign: "center", marginTop: "50px" }}>
                Loading...
            </div>
        );
    }

    // Not logged in
    if (!token) {
        return <Navigate to="/auth" state={{ from: location }} replace />;
    }

    //  Role mismatch (admin only route)
    if (role && user?.role !== role) {
        return <Navigate to="/" replace />;
    }

    // Authorized
    return children;
}

export default ProtectedRoute;