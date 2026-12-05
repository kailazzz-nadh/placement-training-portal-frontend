
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Register.css";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        phone: ""
    });

    const [errors, setErrors] = useState({});
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        // Allow only digits in phone number
        const updatedValue =
            name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value;

        setFormData((prev) => ({
            ...prev,
            [name]: updatedValue
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: ""
        }));

        setError("");
    };

    // Validate registration form
    const validateForm = () => {
        const newErrors = {};

        // Name validation
        if (!formData.name.trim()) {
            newErrors.name = "Full name is required";
        } else if (formData.name.trim().length < 3) {
            newErrors.name = "Name must contain at least 3 characters";
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formData.email.trim()) {
            newErrors.email = "Email address is required";
        } else if (!emailRegex.test(formData.email.trim())) {
            newErrors.email = "Please enter a valid email address";
        }

        // Password validation
        const password = formData.password;

        if (!password) {
            newErrors.password = "Password is required";
        } else if (password.length < 8) {
            newErrors.password = "Password must contain at least 8 characters";
        } else if (
            !/[A-Z]/.test(password) ||
            !/[a-z]/.test(password) ||
            !/[0-9]/.test(password) ||
            !/[^A-Za-z0-9]/.test(password)
        ) {
            newErrors.password =
                "Include uppercase, lowercase, number and special character";
        }

        // Phone validation
        const phoneRegex = /^[0-9]{10}$/;

        if (!formData.phone.trim()) {
            newErrors.phone = "Phone number is required";
        } else if (!phoneRegex.test(formData.phone.trim())) {
            newErrors.phone = "Phone number must contain exactly 10 digits";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // Submit registration form
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        // Stop submission if validation fails
        if (!validateForm()) {
            return;
        }

        setLoading(true);

        try {
            const response = await api.post(
                "/api/auth/register",
                {
                    ...formData,
                    name: formData.name.trim(),
                    email: formData.email.trim()
                }
            );

            alert(response.data.message || "Registration successful!");

            navigate("/login");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-container">

            {/* Left welcome section */}
            <div className="register-welcome">
                <div className="welcome-content">

                    <div className="brand">
                        <div className="brand-icon">
                            <span>🎓</span>
                        </div>

                        <div className="brand-details">
                            <h2>CareerLaunch</h2>
                            <span>PLACEMENT & LEARNING PORTAL</span>
                        </div>
                    </div>

                    <div className="welcome-text">
                        <h1>Build Your Future With Us</h1>

                        <p>
                            Prepare yourself for success.
                            Learn new skills, practice your knowledge
                            and get ready for your dream career.
                        </p>

                        <div className="welcome-features">
                            <div>✓ Structured Training Programs</div>
                            <div>✓ Practice and Assessments</div>
                            <div>✓ Career Preparation</div>
                        </div>
                    </div>

                    <div className="welcome-footer">
                        Your journey towards a successful career starts here.
                    </div>

                </div>
            </div>

            {/* Right registration section */}
            <div className="register-form-section">
                <div className="register-card">

                    <h1>Create Account</h1>

                    <p className="register-subtitle">
                        Join our Placement Training Portal
                    </p>

                    {error && (
                        <div className="error-message">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} noValidate>

                        {/* Full Name */}
                        <div className="form-group">
                            <label>Full Name</label>

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter your full name"
                                value={formData.name}
                                onChange={handleChange}
                                className={errors.name ? "input-error" : ""}
                            />

                            {errors.name && (
                                <small className="field-error">
                                    {errors.name}
                                </small>
                            )}
                        </div>

                        {/* Email */}
                        <div className="form-group">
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

                        {/* Password */}
                        <div className="form-group">
                            <label>Password</label>

                            <input
                                type="password"
                                name="password"
                                placeholder="Create a password"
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

                        {/* Phone Number */}
                        <div className="form-group">
                            <label>Phone Number</label>

                            <input
                                type="tel"
                                name="phone"
                                placeholder="Enter your phone number"
                                value={formData.phone}
                                onChange={handleChange}
                                maxLength={10}
                                inputMode="numeric"
                                className={errors.phone ? "input-error" : ""}
                            />

                            {errors.phone && (
                                <small className="field-error">
                                    {errors.phone}
                                </small>
                            )}
                        </div>

                        <button type="submit" disabled={loading}>
                            {loading ? "Creating Account..." : "Register"}
                        </button>

                    </form>

                    <p className="login-link">
                        Already have an account?{" "}
                        <Link to="/login">Login</Link>
                    </p>

                </div>
            </div>

        </div>
    );
}

export default Register;
