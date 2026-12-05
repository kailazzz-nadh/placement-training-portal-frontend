
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import "./AdminLogin.css";

function AdminLogin() {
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

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: ""
        }));

        setError("");
    };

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

        if (!validateForm()) {
            return;
        }

        setLoading(true);

        try {
            const response = await api.post("/api/auth/login", {
                email: formData.email.trim(),
                password: formData.password
            });

            const { token, email, role } = response.data;

            // Only ADMIN users can access the admin dashboard
            if (role !== "ADMIN") {
                setError("Access denied. Admin credentials are required.");
                return;
            }

            if (!token) {
                setError("Login failed. Authentication token was not received.");
                return;
            }

            localStorage.setItem("token", token);
            localStorage.setItem("email", email);
            localStorage.setItem("role", role);

            navigate("/admin/dashboard");

        } catch (err) {
            console.error("Admin login error:", err.response?.data || err);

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
        <div className="admin-login-container">

            {/* LEFT WELCOME SECTION */}
            <div className="admin-login-welcome">

                <div className="admin-welcome-content">

                    <div className="admin-login-brand">
                        <div className="admin-brand-icon">
                            <span>🎓</span>
                        </div>

                        <div className="admin-brand-details">
                            <h2>CareerLaunch</h2>
                            <span>ADMINISTRATION PORTAL</span>
                        </div>
                    </div>

                    <div className="admin-welcome-text">
                        <h1>Manage. Guide. Inspire.</h1>

                        <p>
                            Welcome to the CareerLaunch administration portal.
                            Manage training resources, support students and
                            make learning more effective.
                        </p>

                        <div className="admin-welcome-features">
                            <div>✓ Manage Training Modules</div>
                            <div>✓ Monitor Student Activities</div>
                            <div>✓ Organize Learning Resources</div>
                        </div>
                    </div>

                    <div className="admin-welcome-footer">
                        Empower Learning. Build Careers.
                    </div>

                </div>
            </div>

            {/* RIGHT LOGIN SECTION */}
            <div className="admin-login-form-section">

                <div className="admin-login-card">

                    <div className="admin-login-heading">
                        <span className="admin-lock-icon">🔐</span>
                        <h1>Admin Login</h1>
                        <p>Sign in to access the administration portal</p>
                    </div>

                    {error && (
                        <div className="admin-login-error">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} noValidate>

                        <div className="admin-form-group">
                            <label>Email Address</label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your admin email"
                                value={formData.email}
                                onChange={handleChange}
                                className={errors.email ? "input-error" : ""}
                            />

                            {errors.email && (
                                <small className="admin-field-error">
                                    {errors.email}
                                </small>
                            )}
                        </div>

                        <div className="admin-form-group">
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
                                <small className="admin-field-error">
                                    {errors.password}
                                </small>
                            )}
                        </div>

                        <button type="submit" disabled={loading}>
                            {loading ? "Signing In..." : "Login as Admin"}
                        </button>

                    </form>

                    <p className="admin-back-link">
                        Are you a student?{" "}
                        <Link to="/login">Student Login</Link>
                    </p>

                </div>
            </div>

        </div>
    );
}

export default AdminLogin;
