import {
    FaBox,
    FaCog,
    FaCreditCard,
    FaHome,
    FaShoppingCart,
    FaTruck,
    FaPlus,
    FaSignOutAlt,
} from "react-icons/fa";

import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../redux/slices/authSlice";

import "../assets/css/Sidebar.css";

function Sidebar() {
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    // ✅ Active route check
    const isActive = (path) => location.pathname.startsWith(path);

    const menuItems = [
        { name: "Dashboard", icon: <FaHome />, path: "/admin" },
        { name: "Orders", icon: <FaShoppingCart />, path: "/admin/orders" },
        { name: "Products", icon: <FaBox />, path: "/admin/products" },
        { name: "Add Product", icon: <FaPlus />, path: "/admin/products/add" },
        { name: "Shipping", icon: <FaTruck />, path: "/admin/shipping" },
        { name: "Payment", icon: <FaCreditCard />, path: "/admin/payment" },
        { name: "Settings", icon: <FaCog />, path: "/admin/settings" },
    ];

    const handleLogout = () => {
        dispatch(logout());
        navigate("/auth");
    };

    return (
        <div className="sidebar">

            {/* LOGO */}
            <div className="logo" onClick={() => navigate("/")}>
                E-Comm
            </div>

            {/* MENU */}
            <ul className="menu">
                {menuItems.map((item, index) => (
                    <li
                        key={index}
                        className={isActive(item.path) ? "active" : ""}
                    >
                        <Link to={item.path}>
                            {item.icon}
                            <span>{item.name}</span>
                        </Link>
                    </li>
                ))}
            </ul>

            {/* LOGOUT */}
            <div className="sidebar-footer">
                <button onClick={handleLogout}>
                    <FaSignOutAlt /> Logout
                </button>
            </div>
        </div>
    );
}

export default Sidebar;