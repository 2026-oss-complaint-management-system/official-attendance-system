import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

// AdminLayout component for admin pages
function AdminLayout({ children }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("admin_user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("admin_user");
    navigate("/admin-login");
  };

  return (
    <div className="min-h-screen bg-light-bg flex flex-col">
      <Navbar
        userRole="admin"
        userName={user.name || "Admin"}
        onLogout={handleLogout}
      />

      <div className="flex flex-1">
        <Sidebar userRole="admin" />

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

export default AdminLayout;
