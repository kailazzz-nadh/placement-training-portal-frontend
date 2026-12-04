
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import api from "../services/api";
import "./ModuleDetails.css";

function ModuleDetails() {

    const { id } = useParams();

    const [module, setModule] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchModule = async () => {

            try {
                setLoading(true);
                setError("");

                const response = await api.get(
                    `/api/student/modules/${id}`
                );

                setModule(response.data);

            } catch (err) {
                console.error("Error fetching module:", err);

                setError(
                    "Unable to load this training module."
                );

            } finally {
                setLoading(false);
            }
        };

        fetchModule();

    }, [id]);

    return (
        <div className="dashboard-container">

            <Sidebar />

            <main className="dashboard-main module-details-main">

                <header className="dashboard-header">
                    <div>
                        <h2>Training Module</h2>
                        <p>Explore your learning material</p>
                    </div>
                </header>
<Link
    to="/student/dashboard"
    className="module-back-link"
>
    ← Back to Training Modules
</Link>
                {loading && (
                    <div className="module-details-message">
                        Loading module details...
                    </div>
                )}

                {!loading && error && (
                    <div className="module-error">
                        {error}
                    </div>
                )}

                {!loading && !error && module && (

                    <div className="module-details-card">

                        <div className="module-details-top">

                            <div className="module-details-icon">
                                📚
                            </div>

                            <span className="module-details-category">
                                {module.categoryName || "Training"}
                            </span>

                        </div>

                        <h1>{module.title}</h1>

                        <p className="module-details-description">
                            {module.description}
                        </p>

                        <div className="module-details-meta">

                            <span>
                                Content Type: {module.contentType}
                            </span>

                            <span>
                                Status: {module.status}
                            </span>

                        </div>

                        <div className="module-content-section">

                            <h2>Learning Content</h2>

                            <div className="module-content">
                                {module.content ? (
                                    <p>{module.content}</p>
                                ) : (
                                    <p>
                                        No learning content is available
                                        for this module.
                                    </p>
                                )}
                            </div>

                        </div>

                        {module.resourceUrl && (
                            <div className="module-resource-section">

                                <h2>Additional Resource</h2>

                                <a
                                    href={module.resourceUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="module-resource-link"
                                >
                                    Open Learning Resource ↗
                                </a>

                            </div>
                        )}

                    </div>

                )}

            </main>

        </div>
    );
}

export default ModuleDetails;
