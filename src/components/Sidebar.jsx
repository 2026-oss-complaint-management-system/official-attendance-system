import { useState } from "react";
import { Link } from "react-router-dom";

// Sidebar component
function Sidebar({ userRole }) {
  const [isOpen, setIsOpen] = useState(true);

  const studentMenuItems = [
    { title: "Dashboard", path: "/dashboard", icon: "📊" },
    { title: "Raise Complaint", path: "/raise-complaint", icon: "📝" },
    { title: "My Complaints", path: "/my-complaints", icon: "📋" },
    { title: "Profile", path: "/profile", icon: "👤" },
  ];

  const adminMenuItems = [
    { title: "Dashboard", path: "/admin-dashboard", icon: "📊" },
  ];

  const menuItems = userRole === "admin" ? adminMenuItems : studentMenuItems;

  return (
    <>
      {/* Toggle button for mobile */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed bottom-6 right-6 z-30 bg-primary text-white p-3 rounded-full shadow-lg"
      >
        {isOpen ? "✕" : "☰"}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed md:static left-0 top-16 h-[calc(100vh-64px)] w-64 bg-white shadow-md transition-transform duration-300 z-20 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <nav className="p-6 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-light-bg hover:text-primary transition-colors"
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.title}</span>
            </Link>
          ))}
        </nav>
      </aside>

      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-10 top-16"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}

export default Sidebar;
