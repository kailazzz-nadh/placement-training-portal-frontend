
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "./AdminModules.css";

const initialFormData = {
    title: "",
    description: "",
    contentType: "NOTE",
    content: "",
    resourceUrl: "",
    categoryId: "",
    status: "DRAFT"
};

function AdminModules() {
    const [modules, setModules] = useState([]);
    const [categories, setCategories] = useState([]);

    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");

    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState(initialFormData);
    const [editingModuleId, setEditingModuleId] = useState(null);

    const [formErrors, setFormErrors] = useState({});
    const [successMessage, setSuccessMessage] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    // Fetch modules and categories
    const fetchData = async () => {
        try {
            setLoading(true);
            setError("");

            const [moduleResponse, categoryResponse] = await Promise.all([
                api.get("/api/admin/modules"),
                api.get("/api/admin/categories")
            ]);

            setModules(moduleResponse.data);
            setCategories(categoryResponse.data);

        } catch (err) {
            console.error("Error loading admin modules:", err);
            setError(
                "Unable to load modules or categories. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // Search and category filtering
    const filteredModules = useMemo(() => {
        return modules.filter((module) => {
            const matchesSearch = module.title
                ?.toLowerCase()
                .includes(searchTerm.trim().toLowerCase());

            const matchesCategory =
                selectedCategory === "all" ||
                String(module.categoryId) === selectedCategory;

            return matchesSearch && matchesCategory;
        });
    }, [modules, searchTerm, selectedCategory]);

    // Handle form input changes
    const handleFormChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => {
            if (name === "contentType") {
                return {
                    ...prev,
                    contentType: value,
                    content: "",
                    resourceUrl: ""
                };
            }

            return {
                ...prev,
                [name]: value
            };
        });

        setFormErrors((prev) => ({
            ...prev,
            [name]: "",
            content: "",
            resourceUrl: ""
        }));
    };

    // Validate form
    const validateForm = () => {
        const newErrors = {};

        if (!formData.title.trim()) {
            newErrors.title = "Module title is required";
        } else if (formData.title.trim().length > 200) {
            newErrors.title = "Title cannot exceed 200 characters";
        }

        if (!formData.categoryId) {
            newErrors.categoryId = "Please select a category";
        }

        if (formData.contentType === "NOTE") {
            if (!formData.content.trim()) {
                newErrors.content = "Please enter the training content";
            }
        }

        if (formData.contentType === "PDF") {
            if (!formData.resourceUrl.trim()) {
                newErrors.resourceUrl = "Please enter the PDF URL";
            } else if (!/^https?:\/\/.+/i.test(formData.resourceUrl.trim())) {
                newErrors.resourceUrl = "Enter a valid URL starting with http:// or https://";
            }
        }

        if (formData.contentType === "VIDEO") {
            if (!formData.resourceUrl.trim()) {
                newErrors.resourceUrl = "Please enter the video URL";
            } else if (!/^https?:\/\/.+/i.test(formData.resourceUrl.trim())) {
                newErrors.resourceUrl = "Enter a valid URL starting with http:// or https://";
            }
        }

        setFormErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // Open module for editing
    const handleEdit = async (id) => {
        try {
            setError("");
            setSuccessMessage("");

            const response = await api.get(`/api/admin/modules/${id}`);

            const module = response.data;

            setFormData({
                title: module.title || "",
                description: module.description || "",
                contentType: module.contentType || "NOTE",
                content: module.content || "",
                resourceUrl: module.resourceUrl || "",
                categoryId: String(module.categoryId || ""),
                status: module.status || "DRAFT"
            });

            setEditingModuleId(id);
            setFormErrors({});
            setShowForm(true);

        } catch (err) {
            console.error("Error loading module:", err);
            setError("Unable to load module details. Please try again.");
        }
    };

    // Open add module form
    const openAddForm = () => {
        setFormData(initialFormData);
        setEditingModuleId(null);
        setFormErrors({});
        setError("");
        setSuccessMessage("");
        setShowForm(true);
    };

    // Close form
    const closeForm = () => {
        setShowForm(false);
        setFormData(initialFormData);
        setEditingModuleId(null);
        setFormErrors({});
    };

    // Add or update module
    const handleSaveModule = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        try {
            setSaving(true);
            setError("");

            const moduleData = {
                title: formData.title.trim(),
                description: formData.description.trim(),
                contentType: formData.contentType,
                content: formData.contentType === "NOTE"
                    ? formData.content.trim()
                    : "",
                resourceUrl: formData.resourceUrl.trim(),
                status: formData.status
            };

            const config = {
                params: {
                    categoryId: formData.categoryId
                }
            };

            if (editingModuleId !== null) {
                // Update existing module
                await api.put(
                    `/api/admin/modules/${editingModuleId}`,
                    moduleData,
                    config
                );

                setSuccessMessage("Training module updated successfully!");

            } else {
                // Add new module
                await api.post(
                    "/api/admin/modules",
                    moduleData,
                    config
                );

                setSuccessMessage("Training module added successfully!");
            }

            closeForm();
            await fetchData();

        } catch (err) {
            console.error("Save module error:", err.response?.data || err);

            setError(
                err.response?.data?.message ||
                `Unable to ${editingModuleId !== null ? "update" : "add"} training module. Please try again.`
            );
        } finally {
            setSaving(false);
        }
    };

    // Delete module
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this training module?"
        );

        if (!confirmed) {
            return;
        }

        try {
            await api.delete(`/api/admin/modules/${id}`);

            setModules((prev) =>
                prev.filter((module) => module.id !== id)
            );

            setSuccessMessage("Training module deleted successfully!");

        } catch (err) {
            console.error("Delete module error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to delete training module."
            );
        }
    };

    return (
        <div className="admin-modules-layout">

            {/* SIDEBAR */}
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

                    <Link to="/admin/dashboard" className="admin-nav-link">
                        <span>▦</span>
                        Dashboard
                    </Link>

                    <Link to="/admin/modules" className="admin-nav-link active">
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
                        className="admin-logout-button"
                        onClick={() => {
                            localStorage.removeItem("token");
                            localStorage.removeItem("email");
                            localStorage.removeItem("role");
                            window.location.href = "/admin/login";
                        }}
                    >
                        <span>↪</span>
                        Logout
                    </button>
                </div>

            </aside>

            {/* MAIN CONTENT */}
            <main className="admin-modules-main">

                <header className="admin-modules-header">
                    <div>
                        <p className="admin-header-label">
                            CONTENT MANAGEMENT
                        </p>

                        <h1>Training Modules</h1>

                        <p>
                            Manage and organize your training resources.
                        </p>
                    </div>

                    <button
                        className="add-module-button"
                        onClick={openAddForm}
                    >
                        + Add Module
                    </button>
                </header>

                {/* SUCCESS MESSAGE */}
                {successMessage && (
                    <div className="admin-module-success">
                        {successMessage}
                        <button onClick={() => setSuccessMessage("")}>
                            ×
                        </button>
                    </div>
                )}

                {/* ERROR MESSAGE */}
                {error && (
                    <div className="admin-module-error">
                        {error}
                        <button onClick={() => setError("")}>
                            ×
                        </button>
                    </div>
                )}

                {/* ADD / EDIT MODULE FORM */}
                {showForm && (
                    <section className="admin-add-form-section">

                        <div className="admin-add-form-heading">
                            <div>
                                <h2>
                                    {editingModuleId !== null
                                        ? "Edit Training Module"
                                        : "Add Training Module"}
                                </h2>

                                <p>
                                    {editingModuleId !== null
                                        ? "Update the training resource details."
                                        : "Enter the details of your new training resource."}
                                </p>
                            </div>

                            <button
                                type="button"
                                className="admin-close-form"
                                onClick={closeForm}
                                disabled={saving}
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleSaveModule} noValidate>

                            <div className="admin-add-form-grid">

                                {/* MODULE TITLE */}
                                <div className="admin-input-group">
                                    <label>Module Title *</label>

                                    <input
                                        type="text"
                                        name="title"
                                        placeholder="Enter module title"
                                        value={formData.title}
                                        onChange={handleFormChange}
                                        className={
                                            formErrors.title
                                                ? "admin-input-error"
                                                : ""
                                        }
                                    />

                                    {formErrors.title && (
                                        <small>{formErrors.title}</small>
                                    )}
                                </div>

                                {/* CATEGORY */}
                                <div className="admin-input-group">
                                    <label>Category *</label>

                                    <select
                                        name="categoryId"
                                        value={formData.categoryId}
                                        onChange={handleFormChange}
                                        className={
                                            formErrors.categoryId
                                                ? "admin-input-error"
                                                : ""
                                        }
                                    >
                                        <option value="">
                                            Select category
                                        </option>

                                        {categories
                                            .filter(
                                                (category) =>
                                                    category.status === "ACTIVE"
                                            )
                                            .map((category) => (
                                                <option
                                                    key={category.id}
                                                    value={category.id}
                                                >
                                                    {category.name}
                                                </option>
                                            ))}
                                    </select>

                                    {formErrors.categoryId && (
                                        <small>{formErrors.categoryId}</small>
                                    )}
                                </div>

                                {/* CONTENT TYPE */}
                                <div className="admin-input-group">
                                    <label>Content Type *</label>

                                    <select
                                        name="contentType"
                                        value={formData.contentType}
                                        onChange={handleFormChange}
                                    >
                                        <option value="NOTE">NOTE</option>
                                        <option value="PDF">PDF</option>
                                        <option value="VIDEO">VIDEO</option>
                                    </select>
                                </div>

                                {/* STATUS */}
                                <div className="admin-input-group">
                                    <label>Status</label>

                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleFormChange}
                                    >
                                        <option value="DRAFT">DRAFT</option>
                                        <option value="PUBLISHED">PUBLISHED</option>
                                    </select>
                                </div>

                                {/* DESCRIPTION */}
                                <div className="admin-input-group admin-full-width">
                                    <label>Description</label>

                                    <textarea
                                        name="description"
                                        placeholder="Enter a short module description"
                                        value={formData.description}
                                        onChange={handleFormChange}
                                        rows="3"
                                    />
                                </div>

                                {/* NOTE CONTENT */}
                                {formData.contentType === "NOTE" && (
                                    <div className="admin-input-group admin-full-width">
                                        <label>Training Content *</label>

                                        <textarea
                                            name="content"
                                            placeholder="Enter the training content"
                                            value={formData.content}
                                            onChange={handleFormChange}
                                            rows="5"
                                            className={
                                                formErrors.content
                                                    ? "admin-input-error"
                                                    : ""
                                            }
                                        />

                                        {formErrors.content && (
                                            <small>{formErrors.content}</small>
                                        )}
                                    </div>
                                )}

                                {/* PDF URL */}
                                {formData.contentType === "PDF" && (
                                    <div className="admin-input-group admin-full-width">
                                        <label>PDF URL *</label>

                                        <input
                                            type="url"
                                            name="resourceUrl"
                                            placeholder="Enter the hosted PDF URL"
                                            value={formData.resourceUrl}
                                            onChange={handleFormChange}
                                            className={
                                                formErrors.resourceUrl
                                                    ? "admin-input-error"
                                                    : ""
                                            }
                                        />

                                        {formErrors.resourceUrl && (
                                            <small>
                                                {formErrors.resourceUrl}
                                            </small>
                                        )}
                                    </div>
                                )}

                                {/* VIDEO URL */}
                                {formData.contentType === "VIDEO" && (
                                    <div className="admin-input-group admin-full-width">
                                        <label>Video URL *</label>

                                        <input
                                            type="url"
                                            name="resourceUrl"
                                            placeholder="Enter the video URL (YouTube, etc.)"
                                            value={formData.resourceUrl}
                                            onChange={handleFormChange}
                                            className={
                                                formErrors.resourceUrl
                                                    ? "admin-input-error"
                                                    : ""
                                            }
                                        />

                                        {formErrors.resourceUrl && (
                                            <small>
                                                {formErrors.resourceUrl}
                                            </small>
                                        )}
                                    </div>
                                )}

                            </div>

                            {/* FORM ACTIONS */}
                            <div className="admin-add-form-actions">

                                <button
                                    type="button"
                                    className="admin-cancel-button"
                                    onClick={closeForm}
                                    disabled={saving}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="admin-save-button"
                                    disabled={saving}
                                >
                                    {saving
                                        ? "Saving..."
                                        : editingModuleId !== null
                                            ? "Update Module"
                                            : "Save Module"}
                                </button>

                            </div>

                        </form>
                    </section>
                )}

                {/* SEARCH AND FILTER */}
                <section className="admin-modules-filters">

                    <div className="admin-module-search">
                        <span>🔍</span>

                        <input
                            type="text"
                            placeholder="Search modules by title..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />

                        {searchTerm && (
                            <button
                                type="button"
                                onClick={() => setSearchTerm("")}
                            >
                                Clear
                            </button>
                        )}
                    </div>

                    <div className="admin-category-filter">
                        <label htmlFor="moduleCategory">
                            Category
                        </label>

                        <select
                            id="moduleCategory"
                            value={selectedCategory}
                            onChange={(e) =>
                                setSelectedCategory(e.target.value)
                            }
                        >
                            <option value="all">All Categories</option>

                            {categories
                                .filter(
                                    (category) =>
                                        category.status === "ACTIVE"
                                )
                                .map((category) => (
                                    <option
                                        key={category.id}
                                        value={category.id}
                                    >
                                        {category.name}
                                    </option>
                                ))}
                        </select>
                    </div>

                </section>

                {/* MODULE TABLE */}
                <section className="admin-modules-table-section">

                    <div className="admin-modules-table-heading">
                        <div>
                            <h2>All Training Modules</h2>
                            <p>View and manage your learning resources.</p>
                        </div>

                        <span className="admin-module-total">
                            {filteredModules.length} Modules
                        </span>
                    </div>

                    {loading ? (
                        <div className="admin-modules-message">
                            Loading training modules...
                        </div>
                    ) : error && modules.length === 0 ? (
                        <div className="admin-modules-message admin-modules-error">
                            <p>{error}</p>
                            <button onClick={fetchData}>Try Again</button>
                        </div>
                    ) : filteredModules.length === 0 ? (
                        <div className="admin-modules-message">
                            <span>📚</span>
                            <h3>No training modules found</h3>
                            <p>
                                Try changing your search or category filter.
                            </p>
                        </div>
                    ) : (
                        <div className="admin-modules-table-wrapper">

                            <table className="admin-modules-table">

                                <thead>
                                    <tr>
                                        <th>MODULE</th>
                                        <th>CATEGORY</th>
                                        <th>CONTENT TYPE</th>
                                        <th>STATUS</th>
                                        <th>CREATED BY</th>
                                        <th>ACTIONS</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredModules.map((module) => (
                                        <tr key={module.id}>

                                            <td>
                                                <div className="admin-module-title">
                                                    {module.title}
                                                </div>

                                                <div className="admin-module-description">
                                                    {module.description || "No description"}
                                                </div>
                                            </td>

                                            <td>
                                                {module.categoryName || "General"}
                                            </td>

                                            <td>
                                                <span className="admin-content-type">
                                                    {module.contentType}
                                                </span>
                                            </td>

                                            <td>
                                                <span
                                                    className={`admin-module-status ${
                                                        module.status === "PUBLISHED"
                                                            ? "published"
                                                            : "draft"
                                                    }`}
                                                >
                                                    {module.status || "UNKNOWN"}
                                                </span>
                                            </td>

                                            <td>
                                                {module.createdByName || "Admin"}
                                            </td>

                                            <td>
                                                <div className="admin-module-actions">

                                                    <button
                                                        className="edit-module-action"
                                                        title="Edit module"
                                                        onClick={() =>
                                                            handleEdit(module.id)
                                                        }
                                                    >
                                                        ✏️
                                                    </button>

                                                    <button
                                                        className="delete-module-action"
                                                        title="Delete module"
                                                        onClick={() =>
                                                            handleDelete(module.id)
                                                        }
                                                    >
                                                        🗑️
                                                    </button>

                                                </div>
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

export default AdminModules;
