
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./AdminDashboard.css";

function AdminDashboard() {
    const navigate = useNavigate();

    const [modules, setModules] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const adminEmail = localStorage.getItem("email") || "Administrator";

    useEffect(() => {
        const fetchModules = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get("/api/admin/modules");
                setModules(response.data);
            } catch (err) {
                console.error("Error fetching admin modules:", err);
                setError(
                    "Unable to load training modules. Please check your admin API access."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchModules();
    }, []);

    const publishedCount = modules.filter(
        (module) => module.status === "PUBLISHED"
    ).length;

    const draftCount = modules.filter(
        (module) => module.status === "DRAFT"
    ).length;

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("email");
        localStorage.removeItem("role");
        navigate("/admin/login");
    };

    return (
        <div className="admin-dashboard-layout">

            {/* ADMIN SIDEBAR */}
            <aside className="admin-sidebar">

                <div className="admin-sidebar-brand">
                    <div className="admin-sidebar-logo">🎓</div>
                    <div>
                        <h2>CareerLaunch</h2>
                        <span>ADMIN PORTAL</span>
                    </div>
                </div>

                <nav className="admin-sidebar-nav">
                    <p className="admin-nav-heading">MAIN MENU</p>

                    <Link to="/admin/dashboard" className="admin-nav-link active">
                        <span>▦</span>
                        Dashboard
                    </Link>

                    <Link to="/admin/modules" className="admin-nav-link">
                        <span>📚</span>
                        Training Modules
                    </Link>

                    <Link to="/admin/categories" className="admin-nav-link">
                        <span>📂</span>
                        Categories
                    </Link>

                    <Link to="/admin/students" className="admin-nav-link">
                        <span>👥</span>
                        Students
                    </Link>
                </nav>

                <div className="admin-sidebar-bottom">
                    <button
                        type="button"
                        className="admin-logout-button"
                        onClick={handleLogout}
                    >
                        <span>↪</span>
                        Logout
                    </button>
                </div>

            </aside>

            {/* MAIN CONTENT */}
            <main className="admin-dashboard-main">

                <header className="admin-dashboard-header">
                    <div>
                        <p className="admin-header-label">ADMINISTRATION</p>
                        <h1>Dashboard</h1>
                    </div>

                    <div className="admin-header-profile">
                        <div className="admin-profile-avatar">
                            {adminEmail.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <strong>Administrator</strong>
                            <span>{adminEmail}</span>
                        </div>
                    </div>
                </header>

                <section className="admin-welcome-banner">
                    <div>
                        <p>WELCOME BACK!</p>
                        <h2>Manage your learning platform.</h2>
                        <span>
                            Keep track of training resources and student learning.
                        </span>
                    </div>
                    <div className="admin-banner-icon">🎓</div>
                </section>

                <section className="admin-stats-grid">

                    <div className="admin-stat-card">
                        <div className="admin-stat-icon purple">📚</div>
                        <div>
                            <p>Total Modules</p>
                            <h2>{loading ? "..." : modules.length}</h2>
                            <span>Training resources</span>
                        </div>
                    </div>

                    <div className="admin-stat-card">
                        <div className="admin-stat-icon green">✓</div>
                        <div>
                            <p>Published Modules</p>
                            <h2>{loading ? "..." : publishedCount}</h2>
                            <span>Available to students</span>
                        </div>
                    </div>

                    <div className="admin-stat-card">
                        <div className="admin-stat-icon orange">📝</div>
                        <div>
                            <p>Draft Modules</p>
                            <h2>{loading ? "..." : draftCount}</h2>
                            <span>Not yet published</span>
                        </div>
                    </div>

                    <div className="admin-stat-card">
                        <div className="admin-stat-icon blue">👥</div>
                        <div>
                            <p>Total Students</p>
                            <h2>—</h2>
                            <span>Student statistics API needed</span>
                        </div>
                    </div>

                </section>

                <section className="admin-recent-section">

                    <div className="admin-section-heading">
                        <div>
                            <h2>Training Modules</h2>
                            <p>Overview of your training resources</p>
                        </div>

                        <Link to="/admin/modules" className="admin-view-all">
                            Manage Modules →
                        </Link>
                    </div>

                    {loading ? (
                        <div className="admin-dashboard-message">
                            Loading training modules...
                        </div>
                    ) : error ? (
                        <div className="admin-dashboard-message admin-dashboard-error">
                            {error}
                        </div>
                    ) : modules.length === 0 ? (
                        <div className="admin-dashboard-message">
                            <span>📚</span>
                            <h3>No training modules yet</h3>
                            <p>Add your first training module to get started.</p>
                            <Link to="/admin/modules" className="admin-add-module-link">
                                Manage Training Modules
                            </Link>
                        </div>
                    ) : (
                        <div className="admin-module-table-wrapper">
                            <table className="admin-module-table">
                                <thead>
                                    <tr>
                                        <th>Module Name</th>
                                        <th>Category</th>
                                        <th>Content Type</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {modules.slice(0, 5).map((module) => (
                                        <tr key={module.id}>
                                            <td>{module.title}</td>
                                            <td>{module.categoryName || "General"}</td>
                                            <td>{module.contentType}</td>
                                            <td>
                                                <span
                                                    className={`admin-status ${
                                                        module.status === "PUBLISHED"
                                                            ? "published"
                                                            : "draft"
                                                    }`}
                                                >
                                                    {module.status || "UNKNOWN"}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                </section>

            </main>
        </div>
    );
}

export default AdminDashboard;
