import "../assets/css/AdminNavbar.css";
import { FaBell, FaEnvelope } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/slices/authSlice";
import { useNavigate } from "react-router-dom";

function AdminNavbar() {
    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate("/auth");
    };

    return (
        <div className="admin-navbar">

            {/* LEFT - TITLE */}
            <div className="admin-left">
                <h3>Admin Panel</h3>
            </div>

            {/* CENTER - SEARCH */}
            <div className="admin-search">
                <input type="text" placeholder="Search..." />
            </div>

            {/* RIGHT */}
            <div className="admin-right">

                {/* ICONS */}
                <FaEnvelope className="icon" />
                <FaBell className="icon" />

                {/* USER */}
                {user ? (
                    <div className="admin-user">

                        {/* AVATAR */}
                        <div
                            className="avatar"
                            onClick={() => navigate("/profile")}
                        >
                            {user?.name?.[0]?.toUpperCase() || "U"}
                        </div>

                        {/* LOGOUT */}
                        <button
                            onClick={handleLogout}
                            className="logout-btn"
                        >
                            Logout
                        </button>

                    </div>
                ) : (
                    <button
                        onClick={() => navigate("/auth")}
                        className="login-btn"
                    >
                        Login
                    </button>
                )}
            </div>
        </div>
    );
}

export default AdminNavbar;