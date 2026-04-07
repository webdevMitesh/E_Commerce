import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/slices/authSlice";
import { FaShoppingCart } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import "../assets/css/Navbar.css";

function Navbar() {
    const { user } = useSelector((state) => state.auth);
    const cartCount = useSelector((state) => state.cart.count);

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        dispatch(logout());
        navigate("/auth");
    };

    const isActive = (path) => location.pathname === path;

    return (
        <header className="navbar">
            <div className="navbar-container">

                {/* LEFT */}
                <div className="navbar-left">
                    <div className="navbar-title" onClick={() => navigate("/")}>
                        <span style={{ color: "#38bdf8" }}>E</span>-Comm
                    </div>
                </div>

                {/* CENTER */}
                <nav className="nav-links">

                    <span
                        className={isActive("/") ? "active" : ""}
                        onClick={() => navigate("/")}
                    >
                        HOME
                    </span>

                    <span
                        className={isActive("/shop") ? "active" : ""}
                        onClick={() => navigate("/shop")}
                    >
                        SHOP
                    </span>

                    {/* FIXED ORDERS BUTTON */}
                    {user && (
                        <span
                            className={isActive("/orders") ? "active" : ""}
                            onClick={() => navigate("/orders")}
                        >
                            ORDERS
                        </span>
                    )}

                    {user?.role === "admin" && (
                        <span
                            className={isActive("/admin") ? "active" : ""}
                            onClick={() => navigate("/admin")}
                        >
                            ADMIN
                        </span>
                    )}

                </nav>

                {/* RIGHT */}
                <div className="navbar-right">

                    {/* CART */}
                    <div
                        className="nav-icon cart"
                        onClick={() => navigate("/cart")}
                    >
                        <FaShoppingCart />

                        {cartCount > 0 && (
                            <span className="badge">{cartCount}</span>
                        )}
                    </div>

                    {user ? (
                        <div className="user-dropdown">

                            <div className="avatar">
                                {user?.name
                                    ? user.name.charAt(0).toUpperCase()
                                    : "U"}
                            </div>

                            <div className="dropdown-menu">

                                {/* ADD ORDERS HERE ALSO */}
                                <div onClick={() => navigate("/orders")}>
                                    My Orders
                                </div>

                                <div onClick={() => navigate("/profile")}>
                                    Profile
                                </div>

                                <div onClick={handleLogout} className="logout">
                                    Logout
                                </div>

                            </div>

                        </div>
                    ) : (
                        <span
                            className="login-btn"
                            onClick={() => navigate("/auth")}
                        >
                            Login / Signup
                        </span>
                    )}
                </div>
            </div>
        </header>
    );
}

export default Navbar;