import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login/Login";
import Dashboard from "./pages/Dashboard/Dashboard";
import MainLayout from "./components/Layout/MainLayout";
import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";
import Attendance from "./pages/Attendance/Attendance";
import Report from "./pages/Report/Report";
import Groups from "./pages/Groups/Groups";
import Students from "./pages/Students/Students";

const App = () => (
    <Routes>
        <Route element={<PublicRoute />}>
            <Route path="/login" element={<Login />} />
        </Route>

        <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
                <Route
                    path="/"
                    element={<Navigate to="/dashboard" replace />}
                />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/attendance" element={<Attendance />} />
                <Route path="/reports" element={<Report />} />
                <Route path="/groups" element={<Groups />} />
                <Route path="/students" element={<Students />} />
            </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
);

export default App;
