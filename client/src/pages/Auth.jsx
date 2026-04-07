import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginSuccess } from "../redux/slices/authSlice";
import API from "../services/api";
import "../assets/css/Auth.css";

function Auth() {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { user } = useSelector((state) => state.auth);

    // Redirect if already logged in
    useEffect(() => {
        if (user) {
            navigate("/");
        }
    }, [user, navigate]);

    // Validation
    const validate = () => {
        if (!email.trim() || !password.trim()) {
            return "Please fill all required fields";
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return "Invalid email format";
        }

        if (password.length < 6) {
            return "Password must be at least 6 characters";
        }

        if (!isLogin && !name.trim()) {
            return "Name is required";
        }

        return null;
    };

    const handleSubmit = async () => {
        const validationError = validate();
        if (validationError) {
            setError(validationError);
            return;
        }

        try {
            setLoading(true);
            setError("");

            const endpoint = isLogin ? "/auth/login" : "/auth/register";

            const res = await API.post(endpoint, {
                name: name.trim(),
                email: email.trim(),
                password: password.trim(),
            });

            // Store user
            dispatch(
                loginSuccess({
                    user: res.data.user,
                    token: res.data.token,
                })
            );

            // 🔥 Redirect
            if (res.data.user.role === "admin") {
                navigate("/admin");
            } else {
                navigate("/");
            }

        } catch (err) {
            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    };

    // Enter key support
    const handleKeyPress = (e) => {
        if (e.key === "Enter") {
            handleSubmit();
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-left">
                <h1>Dash-Stack</h1>
                <p>Welcome Back</p>
            </div>

            <div className="auth-right">
                <div className="auth-box">

                    <h2>{isLogin ? "Login" : "Create Account"}</h2>

                    {error && <p className="error">{error}</p>}

                    {!isLogin && (
                        <input
                            type="text"
                            placeholder="Full Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            onKeyDown={handleKeyPress}
                        />
                    )}

                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onKeyDown={handleKeyPress}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onKeyDown={handleKeyPress}
                    />

                    <button onClick={handleSubmit} disabled={loading}>
                        {loading ? "Please wait..." : isLogin ? "Login" : "Sign Up"}
                    </button>

                    <p onClick={() => setIsLogin(!isLogin)}>
                        {isLogin
                            ? "Don't have an account? Sign Up"
                            : "Already have an account? Login"}
                    </p>

                </div>
            </div>
        </div>
    );
}

export default Auth;