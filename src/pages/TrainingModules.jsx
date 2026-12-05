
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import api from "../services/api";
import "./TrainingModules.css";

function TrainingModules() {
    const [modules, setModules] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Load all published training modules
    const fetchModules = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/api/student/modules");
            setModules(response.data);
        } catch (err) {
            console.error("Error fetching modules:", err);
            setError("Unable to load training modules. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchModules();
    }, []);

    // Get unique categories from the modules
    const categories = useMemo(() => {
        const categoryMap = new Map();

        modules.forEach((module) => {
            if (module.categoryId && module.categoryName) {
                categoryMap.set(module.categoryId, module.categoryName);
            }
        });

        return Array.from(categoryMap, ([id, name]) => ({ id, name }));
    }, [modules]);

    // Search and category filtering
    const filteredModules = useMemo(() => {
        return modules.filter((module) => {
            const matchesSearch =
                module.title?.toLowerCase().includes(searchTerm.trim().toLowerCase());

            const matchesCategory =
                selectedCategory === "all" ||
                String(module.categoryId) === selectedCategory;

            return matchesSearch && matchesCategory;
        });
    }, [modules, searchTerm, selectedCategory]);

    const getContentIcon = (contentType) => {
        switch (contentType) {
            case "VIDEO":
                return "🎥";
            case "DOCUMENT":
                return "📄";
            case "NOTE":
                return "📝";
            default:
                return "📚";
        }
    };

    return (
        <div className="training-layout">
            <Sidebar />

            <main className="training-main">
                <header className="training-header">
                    <div>
                        <p className="training-subtitle">LEARNING RESOURCES</p>
                        <h1>Training Modules</h1>
                        <p>Explore learning materials and improve your skills.</p>
                    </div>
                </header>

                <section className="training-search-section">
                    <div className="training-search-box">
                        <span>🔍</span>
                        <input
                            type="text"
                            placeholder="Search modules by title..."
                            value={searchTerm}
                            onChange={(event) => setSearchTerm(event.target.value)}
                        />
                        {searchTerm && (
                            <button
                                type="button"
                                className="clear-search"
                                onClick={() => setSearchTerm("")}
                            >
                                Clear
                            </button>
                        )}
                    </div>

                    <div className="training-filter">
                        <label htmlFor="categoryFilter">Category</label>
                        <select
                            id="categoryFilter"
                            value={selectedCategory}
                            onChange={(event) => setSelectedCategory(event.target.value)}
                        >
                            <option value="all">All Categories</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </section>

                <section className="training-results">
                    <div className="training-results-heading">
                        <div>
                            <h2>Available Modules</h2>
                            <p>Choose a module to start learning.</p>
                        </div>

                        <span className="module-count">
                            {filteredModules.length} Modules
                        </span>
                    </div>

                    {loading ? (
                        <div className="training-message">
                            Loading training modules...
                        </div>
                    ) : error ? (
                        <div className="training-message training-error">
                            <p>{error}</p>
                            <button onClick={fetchModules}>Try Again</button>
                        </div>
                    ) : filteredModules.length === 0 ? (
                        <div className="training-message">
                            <span>📚</span>
                            <h3>No modules found</h3>
                            <p>Try changing your search or category filter.</p>
                        </div>
                    ) : (
                        <div className="training-module-grid">
                            {filteredModules.map((module) => (
                                <article className="training-module-card" key={module.id}>
                                    <div className="module-card-top">
                                        <span className="module-icon">
                                            {getContentIcon(module.contentType)}
                                        </span>
                                        <span className="module-type">
                                            {module.contentType}
                                        </span>
                                    </div>

                                    <span className="module-category">
                                        {module.categoryName || "General"}
                                    </span>

                                    <h3>{module.title}</h3>

                                    <p className="module-description">
                                        {module.description || "No description available."}
                                    </p>

                                    <Link
                                        to={`/student/modules/${module.id}`}
                                        className="view-module-button"
                                    >
                                        View Module <span>→</span>
                                    </Link>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default TrainingModules;
