import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";
import ComplaintTable from "../components/ComplaintTable";
import StatCard from "../components/StatCard";
import {
  getAllComplaints,
  getStatistics,
  updateComplaintStatus,
  filterComplaints,
} from "../services/mockApi";

// Admin Dashboard page
function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");
  const [collegeFilter, setCollegeFilter] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const statsData = await getStatistics();
      setStats(statsData);

      const complaintsData = await getAllComplaints();
      const forwardedData = complaintsData.filter((c)=> c.status !== "Pending");
      setComplaints(forwardedData);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateComplaintStatus(id, newStatus);
      setComplaints((prev) =>
        prev.map((c) => (c.id === id ? { ...c, status: newStatus } : c))
      );
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const applyFilters = async () => {
    try {
      const filters = {};
      if (statusFilter) filters.status = statusFilter;
      if (collegeFilter) filters.college = collegeFilter;
      let data;
      if (statusFilter || collegeFilter) {
        data = await filterComplaints(filters);
      } else {
        data = await getAllComplaints();
      }
      setComplaints(data.filter((c) => c.status !== "Pending"));
    } catch (error) {
      console.error("Error applying filters:", error);
    }
  };

  useEffect(() => {
    applyFilters();
  }, [statusFilter, collegeFilter]);

  if (loading) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <p className="text-gray-600">Loading...</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        <h1 className="section-title">Course Professor Dashboard</h1>
        <div className="flex gap-2">
          <Link
            to="/professor-dashboard"
            className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 font-medium hover:bg-gray-300"
          >
            ← Team (Initial Approval)
          </Link>
          <span className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium">
            Course (Final Approval)
          </span>
        </div>

        {/* Statistics Section */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Total Complaints"
              value={stats.total}
              icon="📋"
              color="primary"
            />
            <StatCard
              title="Pending"
              value={stats.pending}
              icon="⏳"
              color="warning"
            />
            <StatCard
              title="In Progress"
              value={stats.inProgress}
              icon="🔄"
              color="primary"
            />
            <StatCard
              title="Resolved"
              value={stats.resolved}
              icon="✅"
              color="success"
            />
          </div>
        )}

        {/* Filters Section */}
        <div className="card">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Filters</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter by Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full"
              >
                <option value="">All Status</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter by College
              </label>
              <select
                value={collegeFilter}
                onChange={(e) => setCollegeFilter(e.target.value)}
                className="w-full"
              >
                <option value="">All Colleges</option>
                <option value="Engineering">Engineering</option>
                <option value="Arts">Arts</option>
                <option value="Medical">Medical</option>
                <option value="Polytechnic">Polytechnic</option>
              </select>
            </div>
          </div>
        </div>

        {/* Complaints Table */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            All Complaints
          </h2>
          <ComplaintTable
            complaints={complaints}
            showActions={true}
            onStatusChange={handleStatusChange}
            loading={loading}
          />
        </div>
      </div>
    </AdminLayout>
  );
}

export default AdminDashboard;
