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

// Admin Dashboard page (강의 교수님 대시보드)
function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const statsData = await getStatistics();
      setStats(statsData);

      const complaintsData = await getAllComplaints();
      const forwardedData = complaintsData.filter((c) => c.status !== "Pending");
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

      let data;
      if (statusFilter) {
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
  }, [statusFilter]);

  if (loading) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <p className="text-gray-600">불러오는 중...</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        <h1 className="section-title">공인출석계 현황 (강의)</h1>
        <div className="flex gap-2">
          <Link
            to="/professor-dashboard"
            className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 font-medium hover:bg-gray-300"
          >
            ← 팀 (1차 승인)
          </Link>
          <span className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium">
            강의 (최종 승인)
          </span>
        </div>

        {/* Statistics Section */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="전체 신청"
              value={stats.total}
              icon="📋"
              color="primary"
            />
            <StatCard
              title="승인 대기"
              value={stats.pending}
              icon="⏳"
              color="warning"
            />
            <StatCard
              title="1차 승인 완료"
              value={stats.inProgress}
              icon="🔄"
              color="primary"
            />
            <StatCard
              title="최종 승인 완료"
              value={stats.resolved}
              icon="✅"
              color="success"
            />
          </div>
        )}

        {/* Filters Section */}
        <div className="card">
          <h2 className="text-lg font-bold text-gray-900 mb-4">신청 상태 필터</h2>
          <div className="max-w-md">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              처리 상태별 조회
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full"
            >
              <option value="">전체 상태</option>
              <option value="In Progress">1차 승인 완료 (최종 승인 대기)</option>
              <option value="Resolved">최종 승인 완료</option>
              <option value="Rejected">반려</option>
            </select>
          </div>
        </div>

        {/* Complaints Table */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            승인 요청 목록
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