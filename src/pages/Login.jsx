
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

    const [errors, setErrors] = useState({});
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

        setErrors({
            ...errors,
            [name]: ""
        });

        setError("");
    };

    // Validate login fields
    const validateForm = () => {
        const newErrors = {};

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formData.email.trim()) {
            newErrors.email = "Email address is required";
        } else if (!emailRegex.test(formData.email.trim())) {
            newErrors.email = "Please enter a valid email address";
        }

        if (!formData.password) {
            newErrors.password = "Password is required";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        // Stop if validation fails
        if (!validateForm()) {
            return;
        }

        setLoading(true);

        try {
            const response = await api.post(
                "/api/auth/login",
                {
                    ...formData,
                    email: formData.email.trim()
                }
            );

            const { token, email, role } = response.data;

            if (!token || !role) {
                setError("Invalid login response. Please try again.");
                return;
            }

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

            const message = err.response?.data?.message;

            setError(
                typeof message === "string"
                    ? message
                    : "Invalid email or password. Please try again."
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

                    <form onSubmit={handleSubmit} noValidate>

                        <div className="login-form-group">
                            <label>Email Address</label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                className={errors.email ? "input-error" : ""}
                            />

                            {errors.email && (
                                <small className="field-error">
                                    {errors.email}
                                </small>
                            )}
                        </div>

                        <div className="login-form-group">
                            <label>Password</label>

                            <input
                                type="password"
                                name="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                className={errors.password ? "input-error" : ""}
                            />

                            {errors.password && (
                                <small className="field-error">
                                    {errors.password}
                                </small>
                            )}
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
