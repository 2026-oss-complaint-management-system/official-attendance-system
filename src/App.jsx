import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/Dashboard";
import ProfessorDashboard from "./pages/ProfessorDashboard";
import RaiseComplaint from "./pages/RaiseComplaint";
import MyComplaints from "./pages/MyComplaints";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/AdminDashboard";
import Signup from "./pages/Signup";

// Protected Route Component
function ProtectedRoute({ children, requiredRole }) {
  const studentUser = localStorage.getItem("student_user");
  const adminUser = localStorage.getItem("admin_user");

  if (requiredRole === "student" && !studentUser) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole === "admin" && !adminUser) {
    return <Navigate to="/admin-login" replace />;
  }

  return children;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin-login" element={<AdminLogin />} />

        {/* Student Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute requiredRole="student">
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/raise-complaint"
          element={
            <ProtectedRoute requiredRole="student">
              <RaiseComplaint />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-complaints"
          element={
            <ProtectedRoute requiredRole="student">
              <MyComplaints />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute requiredRole="student">
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* Admin Protected Routes */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        {/*팀 교수님 대시보드 라우트 추가*/}
        <Route
          path="/professor-dashboard"
          element={
            <ProtectedRoute requiredRole="admin">
              <ProfessorDashboard />
            </ProtectedRoute>
          }
          />

        {/* Catch all - redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}

export default App;
