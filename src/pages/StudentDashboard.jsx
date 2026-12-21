
import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";
import "./StudentDashboard.css";

function StudentDashboard() {

    const studentEmail = localStorage.getItem("email") || "Student";

    // Training module states
    const [modules, setModules] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // AI assistant states
    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([]);
    const [aiLoading, setAiLoading] = useState(false);
    const [aiError, setAiError] = useState("");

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

    // Ask AI doubt
    const handleAskDoubt = async (e) => {

        e.preventDefault();

        if (!question.trim() || aiLoading) {
            return;
        }

        const currentQuestion = question.trim();

        // Display student question
        setMessages((prev) => [
            ...prev,
            {
                role: "student",
                text: currentQuestion
            }
        ]);

        setQuestion("");
        setAiLoading(true);
        setAiError("");

        try {

            const response = await api.post(
                "/api/student/doubts",
                {
                    question: currentQuestion
                }
            );

            // Display AI answer
            setMessages((prev) => [
                ...prev,
                {
                    role: "ai",
                    text: response.data.answer
                }
            ]);

        } catch (err) {

            console.error("AI doubt assistant error:", err);

            const status = err.response?.status;
            const backendMessage =
                typeof err.response?.data?.message === "string"
                    ? err.response.data.message
                    : "";

            if (status === 401) {
                setAiError("Your login session has expired. Please log in again.");
            } else if (status === 429) {
                setAiError(
                    backendMessage ||
                    "AI assistant is busy right now. Please wait a moment and try again."
                );
            } else if (status === 502 || status === 503 || status === 504 || status === 500) {
                setAiError(
                    backendMessage ||
                    "AI assistant is temporarily unavailable. Please try again shortly."
                );
            } else if (status === 400) {
                setAiError(
                    backendMessage ||
                    "Please enter a valid question."
                );
            } else {
                setAiError(
                    backendMessage ||
                    "Unable to reach the AI assistant. Please try again."
                );
            }

        } finally {

            setAiLoading(false);

        }
    };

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


                {/* AI DOUBT ASSISTANT */}

                <section className="ai-assistant-section">

                    <div className="ai-assistant-header">

                        <div>

                            <span className="ai-label">
                                YOUR PERSONAL LEARNING ASSISTANT
                            </span>

                            <h2>AI Doubt Assistant</h2>

                            <p>
                                Have a question? Ask anything about programming,
                                aptitude, technical concepts or interview preparation.
                            </p>

                        </div>

                        <div className="ai-icon">
                            ✨
                        </div>

                    </div>


                    {/* CHAT MESSAGES */}

                    <div className="ai-chat-messages">

                        {messages.length === 0 && (

                            <div className="ai-empty-state">

                                <span>💬</span>

                                <h3>
                                    What would you like to learn today?
                                </h3>

                                <p>
                                    Ask your first question to get started.
                                </p>

                            </div>

                        )}


                        {messages.map((message, index) => (

                            <div
                                key={index}
                                className={`chat-message ${message.role}`}
                            >

                                <div className="chat-avatar">
                                    {message.role === "student" ? "👤" : "✨"}
                                </div>

                                <div className="chat-bubble">

                                    <strong>
                                        {message.role === "student"
                                            ? "You"
                                            : "AI Assistant"}
                                    </strong>

                                    <p>{message.text}</p>

                                </div>

                            </div>

                        ))}


                        {/* AI LOADING */}

                        {aiLoading && (

                            <div className="chat-message ai">

                                <div className="chat-avatar">
                                    ✨
                                </div>

                                <div className="chat-bubble">

                                    <strong>AI Assistant</strong>

                                    <p className="ai-thinking">
                                        Thinking...
                                    </p>

                                </div>

                            </div>

                        )}

                    </div>


                    {/* AI ERROR */}

                    {aiError && (

                        <div className="ai-error">
                            {aiError}
                        </div>

                    )}


                    {/* QUESTION INPUT */}

                    <form
                        className="ai-chat-form"
                        onSubmit={handleAskDoubt}
                    >

                        <input
                            type="text"
                            placeholder="Type your question here..."
                            value={question}
                            onChange={(e) => setQuestion(e.target.value)}
                            disabled={aiLoading}
                            maxLength={2000}
                        />

                        <button
                            type="submit"
                            disabled={aiLoading || !question.trim()}
                        >
                            {aiLoading ? "Thinking..." : "Ask AI ✨"}
                        </button>

                    </form>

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

                            <div className="empty-icon">
                                📚
                            </div>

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
                                    onClick={() =>
                                        window.location.href =
                                        `/student/modules/${module.id}`
                                    }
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
