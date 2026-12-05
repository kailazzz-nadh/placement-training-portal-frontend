
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import ModuleDetails from "./pages/ModuleDetails";
import TrainingModules from "./pages/TrainingModules";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminModules from "./pages/AdminModules";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Register />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route
    path="/student/dashboard"
    element={<StudentDashboard />}
/>
<Route
    path="/student/modules/:id"
    element={<ModuleDetails />}
/>
<Route path="/student/modules" element={<TrainingModules />} />
<Route path="/admin/login" element={<AdminLogin />} />
<Route path="/admin/dashboard" element={<AdminDashboard />} />
<Route path="/admin/modules" element={<AdminModules />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
