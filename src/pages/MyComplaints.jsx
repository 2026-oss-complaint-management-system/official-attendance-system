import { useState, useEffect } from "react";
import UserLayout from "../layouts/UserLayout";
import ComplaintTable from "../components/ComplaintTable";
import { getStudentComplaints, deleteComplaint } from "../services/mockApi";

// MyComplaints page
function MyComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("student_user") || "{}");
      const complaintsData = await getStudentComplaints(user.email || "student@example.com");
      setComplaints(complaintsData);
    } catch (error) {
      console.error("Error fetching complaints:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteComplaint(id);
      setComplaints((prev) => prev.filter((c) => c.id !== id));
    } catch (error) {
      console.error("Error deleting complaint:", error);
    }
  };

  if (loading) {
    return (
      <UserLayout>
        <div className="text-center py-12">
          <p className="text-gray-600">Loading...</p>
        </div>
      </UserLayout>
    );
  }

  return (
    <UserLayout>
      <div className="space-y-6">
        <h1 className="section-title">My Complaints</h1>

        <ComplaintTable
          complaints={complaints}
          showActions={true}
          onDelete={handleDelete}
          loading={loading}
        />
      </div>
    </UserLayout>
  );
}

export default MyComplaints;
