
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Login.css";

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await api.post(
                "/api/auth/login",
                formData
            );

            const { token, email, role } = response.data;

            localStorage.setItem("token", token);
            localStorage.setItem("email", email);
            localStorage.setItem("role", role);

            if (role === "STUDENT") {
                navigate("/student/dashboard");
            } else if (role === "ADMIN") {
                navigate("/admin/dashboard");
            } else {
                setError("Invalid user role.");
            }

        } catch (err) {
            console.error("Login error:", err.response?.data || err);

            setError(
                err.response?.data?.message ||
                err.response?.data ||
                "Invalid email or password. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">

            {/* LEFT WELCOME SECTION */}

            <div className="login-welcome">

                <div className="login-welcome-content">

                    <div className="login-brand">

                        <div className="login-brand-icon">
                            <span>🎓</span>
                        </div>

                        <div className="login-brand-details">
                            <h2>CareerLaunch</h2>
                            <span>PLACEMENT & LEARNING PORTAL</span>
                        </div>

                    </div>

                    <div className="login-welcome-text">

                        <h1>Your Career Journey Starts Here.</h1>

                        <p>
                            Continue your learning journey, improve your
                            skills and prepare yourself for exciting
                            career opportunities.
                        </p>

                    </div>

                    <div className="login-welcome-footer">
                        Learn Today. Lead Tomorrow.
                    </div>

                </div>

            </div>

            {/* RIGHT LOGIN SECTION */}

            <div className="login-form-section">

                <div className="login-card">

                    <h1>Welcome Back!</h1>

                    <p className="login-subtitle">
                        Login to continue your learning journey
                    </p>

                    {error && (
                        <div className="login-error">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="login-form-group">

                            <label>Email Address</label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="login-form-group">

                            <label>Password</label>

                            <input
                                type="password"
                                name="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <button type="submit" disabled={loading}>
                            {loading ? "Signing In..." : "Login"}
                        </button>

                    </form>

                    <p className="login-register-link">
                        Don't have an account?{" "}
                        <Link to="/register">Create Account</Link>
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Login;
