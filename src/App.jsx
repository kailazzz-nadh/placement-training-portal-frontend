
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import ModuleDetails from "./pages/ModuleDetails";
import TrainingModules from "./pages/TrainingModules";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminModules from "./pages/AdminModules";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Public Routes */}
                <Route path="/" element={<Register />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/admin/login" element={<AdminLogin />} />

                {/* Student Protected Routes */}
                <Route element={<ProtectedRoute allowedRole="STUDENT" />}>
                    <Route
                        path="/student/dashboard"
                        element={<StudentDashboard />}
                    />

                    <Route
                        path="/student/modules"
                        element={<TrainingModules />}
                    />

                    <Route
                        path="/student/modules/:id"
                        element={<ModuleDetails />}
                    />
                </Route>

                {/* Admin Protected Routes */}
                <Route element={<ProtectedRoute allowedRole="ADMIN" />}>
                    <Route
                        path="/admin/dashboard"
                        element={<AdminDashboard />}
                    />

                    <Route
                        path="/admin/modules"
                        element={<AdminModules />}
                    />
                </Route>

            </Routes>
        </BrowserRouter>
    );
}

export default App;
