
import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";
import "./StudentDashboard.css";

function StudentDashboard() {

    const studentEmail = localStorage.getItem("email") || "Student";

    const [modules, setModules] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch published training modules
    useEffect(() => {

        const fetchModules = async () => {

            try {
                const response = await api.get("/api/student/modules");

                setModules(response.data);

            } catch (err) {

                console.error("Error fetching modules:", err);

                setError(
                    err.response?.data?.message ||
                    "Unable to load training modules. Please try again."
                );

            } finally {
                setLoading(false);
            }
        };

        fetchModules();

    }, []);

    return (
        <div className="dashboard-container">

            <Sidebar />

            <main className="dashboard-main">

                {/* TOP HEADER */}

                <header className="dashboard-header">

                    <div>
                        <h2>Student Dashboard</h2>
                        <p>Welcome to your learning space</p>
                    </div>

                    <div className="dashboard-user">

                        <div className="user-avatar">
                            {studentEmail.charAt(0).toUpperCase()}
                        </div>

                        <span>{studentEmail}</span>

                    </div>

                </header>


                {/* WELCOME SECTION */}

                <section className="dashboard-welcome">

                    <div>

                        <span className="welcome-label">
                            YOUR LEARNING JOURNEY
                        </span>

                        <h1>Welcome Back!</h1>

                        <p>
                            Keep learning, keep practicing and take
                            another step towards your dream career.
                        </p>

                    </div>

                    <div className="welcome-emoji">
                        🚀
                    </div>

                </section>


                {/* OVERVIEW CARDS */}

                <section className="dashboard-overview">

                    <div className="overview-card">

                        <div className="overview-icon purple">
                            📚
                        </div>

                        <div>
                            <h3>{modules.length}</h3>
                            <p>Available Modules</p>
                        </div>

                    </div>

                    <div className="overview-card">

                        <div className="overview-icon blue">
                            📝
                        </div>

                        <div>
                            <h3>0</h3>
                            <p>Tests Completed</p>
                        </div>

                    </div>

                    <div className="overview-card">

                        <div className="overview-icon green">
                            📈
                        </div>

                        <div>
                            <h3>0%</h3>
                            <p>Learning Progress</p>
                        </div>

                    </div>

                </section>


                {/* TRAINING MODULES */}

                <section className="dashboard-section">

                    <div className="section-heading">

                        <div>
                            <h2>Available Training Modules</h2>

                            <p>
                                Explore the learning resources available to you
                            </p>
                        </div>

                    </div>


                    {/* LOADING */}

                    {loading && (
                        <div className="module-message">
                            Loading training modules...
                        </div>
                    )}


                    {/* ERROR */}

                    {!loading && error && (
                        <div className="module-error">
                            {error}
                        </div>
                    )}


                    {/* EMPTY STATE */}

                    {!loading && !error && modules.length === 0 && (
                        <div className="module-message">
                            <div className="empty-icon">📚</div>

                            <h3>No Training Modules Available</h3>

                            <p>
                                Training modules will appear here
                                once they are published.
                            </p>
                        </div>
                    )}


                    {/* MODULE CARDS */}

                    {!loading && !error && modules.length > 0 && (

                        <div className="learning-cards">

                            {modules.map((module) => (

                               <div
    className="learning-card"
    key={module.id}
    onClick={() => window.location.href = `/student/modules/${module.id}`}
    style={{ cursor: "pointer" }}
>

                                    <div className="learning-icon">
                                        {module.contentType === "VIDEO"
                                            ? "🎥"
                                            : module.contentType === "DOCUMENT"
                                            ? "📄"
                                            : "📚"}
                                    </div>

                                    <span className="module-category">
                                        {module.categoryName || "Training"}
                                    </span>

                                    <h3>{module.title}</h3>

                                    <p>
                                        {module.description ||
                                            "Explore this training module to improve your skills."}
                                    </p>

                                    <div className="module-details">

                                        <span>
                                            {module.contentType || "Learning Material"}
                                        </span>

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

                </section>

            </main>

        </div>
    );
}

export default StudentDashboard;
