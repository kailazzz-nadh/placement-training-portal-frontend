
import { NavLink, useNavigate } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {

    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("email");
        localStorage.removeItem("role");

        navigate("/login");
    };

    return (
        <aside className="sidebar">

            <div className="sidebar-brand">
                <div className="sidebar-logo">🎓</div>

                <div>
                    <h2>CareerLaunch</h2>
                    <span>STUDENT PORTAL</span>
                </div>
            </div>

            <div className="sidebar-menu">

                <p className="sidebar-heading">MENU</p>

                <NavLink to="/student/dashboard" className="sidebar-link">
                    <span>▦</span>
                    Dashboard
                </NavLink>

                <NavLink to="/student/modules" className="sidebar-link">
                    <span>▤</span>
                    Training Modules
                </NavLink>

                <NavLink to="/student/tests" className="sidebar-link">
                    <span>✎</span>
                    My Tests
                </NavLink>

                <NavLink to="/student/progress" className="sidebar-link">
                    <span>▥</span>
                    My Progress
                </NavLink>

                <p className="sidebar-heading account-heading">ACCOUNT</p>

                <NavLink to="/student/profile" className="sidebar-link">
                    <span>♙</span>
                    My Profile
                </NavLink>

            </div>

            <div className="sidebar-bottom">

                <button
                    className="sidebar-logout"
                    onClick={handleLogout}
                >
                    <span>↪</span>
                    Logout
                </button>

                <div className="sidebar-footer">
                    CareerLaunch © 2026
                </div>

            </div>

        </aside>
    );
}

export default Sidebar;

