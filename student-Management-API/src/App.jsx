
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { ThemeProvider } from "./context/ThemeContext";
import { StudentProvider } from "./context/StudentContext";
import { AuthProvider, useAuth } from "./context/AuthContext";

import DashboardLayout from "./layouts/DashboardLayout";

import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Attendance from "./pages/Attendance";
import History from "./pages/History";
import Settings from "./pages/Settings";

import Login from "./pages/Login";
import Register from "./pages/Register";

import ProtectedRoute from "./routes/ProtectedRoute";

// Login route
function LoginRoute() {
  const { user } = useAuth();

  return user ? <Navigate to="/" replace /> : <Login />;
}

function AppRoutes() {
  return (
    <Routes>

      {/* Login */}
      <Route path="/login" element={<LoginRoute />} />

      {/* Register - Always accessible */}
      <Route path="/register" element={<Register />} />

      {/* Protected Dashboard */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>

          <Route path="/" element={<Dashboard />} />

          <Route path="/students" element={<Students />} />

          <Route path="/attendance" element={<Attendance />} />

          <Route path="/history" element={<History />} />

          <Route path="/settings" element={<Settings />} />

        </Route>
      </Route>

      {/* Other routes */}
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <StudentProvider>
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </StudentProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
