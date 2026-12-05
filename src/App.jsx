
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import ModuleDetails from "./pages/ModuleDetails";
import TrainingModules from "./pages/TrainingModules";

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
            </Routes>
        </BrowserRouter>
    );
}

export default App;
