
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
                "/api/auth/register",
                formData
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
                    <div className="error-message">{error}</div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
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

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Phone Number</label>
                        <input
                            type="tel"
                            name="phone"
                            placeholder="Enter your phone number"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                        />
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
