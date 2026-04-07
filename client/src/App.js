import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";

// Pages
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Cart from "./pages/cart";
import Order from "./pages/Order";

// Admin Pages
import AdminDashboard from "./pages/admin/Dashboard";
import ProductList from "./pages/admin/ProductList";
import AddProduct from "./pages/admin/AddProduct";
import EditProduct from "./pages/admin/EditProduct";
import Orders from "./pages/admin/Orders";

// Layout
import AdminLayout from "./layout/AdminLayout";

// Components
import Navbar from "./components/Navbar";
import ProtectedRoute from "./routes/ProtectedRoute";

// Redux
import { setUser } from "./redux/slices/authSlice";

// API
import API from "./services/api";

import "./App.css";

function App() {
  const location = useLocation();
  const dispatch = useDispatch();

  const { user, token } = useSelector((state) => state.auth);

  const isAuthPage = location.pathname.startsWith("/auth");
  const isAdminPage = location.pathname.startsWith("/admin");

  // 🔹 Load user only once (no loading state needed)
  useEffect(() => {
    const loadUser = async () => {
      if (!token || user) return;

      try {
        const { data } = await API.get("/auth/profile");
        dispatch(setUser(data));
      } catch {
        dispatch(setUser(null));
        localStorage.removeItem("token");
      }
    };

    loadUser();
  }, [token, user, dispatch]);

  return (
    <>
      {/* Show Navbar only for user pages */}
      {!isAuthPage && !isAdminPage && <Navbar />}

      <Routes>
        {/* HOME */}
        <Route
          path="/"
          element={
            user?.role === "admin"
              ? <Navigate to="/admin" replace />
              : <Home />
          }
        />

        {/* AUTH */}
        <Route
          path="/auth"
          element={
            user ? (
              user.role === "admin"
                ? <Navigate to="/admin" replace />
                : <Navigate to="/" replace />
            ) : (
              <Auth />
            )
          }
        />

        {/* CART */}
        <Route path="/cart" element={<Cart />} />

        {/* Oder for User */}
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Order />
            </ProtectedRoute>
          }
        />

        {/* ADMIN */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="orders" element={<Orders />} />
          <Route path="products" element={<ProductList />} />
          <Route path="products/add" element={<AddProduct />} />
          <Route path="products/edit/:id" element={<EditProduct />} />
        </Route>

        {/* FALLBACK */}
        <Route
          path="*"
          element={
            user?.role === "admin"
              ? <Navigate to="/admin" replace />
              : <Navigate to="/" replace />
          }
        />
      </Routes>
    </>
  );
}

export default App;