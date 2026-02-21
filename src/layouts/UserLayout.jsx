import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

// UserLayout component for student pages
function UserLayout({ children }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("student_user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("student_user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-light-bg flex flex-col">
      <Navbar
        userRole="student"
        userName={user.name || "Student"}
        onLogout={handleLogout}
      />

      <div className="flex flex-1">
        <Sidebar userRole="student" />

        <main className="flex-1 md:ml-64 p-4 md:p-8">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default UserLayout;
