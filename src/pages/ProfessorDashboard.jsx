import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";
import StatCard from "../components/StatCard";
import ComplaintTable from "../components/ComplaintTable";
import {
  getAllComplaints,
  getStatistics,
  updateComplaintStatus,
} from "../services/mockApi";

// Professor Dashboard page (팀 교수님 대시보드)
function ProfessorDashboard() {
  const [stats, setStats] = useState(null);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statsData = await getStatistics();
        setStats(statsData);

        const complaintsData = await getAllComplaints();
        setRequests(complaintsData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateComplaintStatus(id, newStatus);
      setRequests((prev) =>
        prev.map((req) => (req.id === id ? { ...req, status: newStatus } : req))
      );
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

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
        <h1 className="section-title">공인출석계 현황 (팀)</h1>
        <div className="flex gap-2">
          <span className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium">
            팀 (1차 승인)
          </span>
          <Link
            to="/admin-dashboard"
            className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 font-medium hover:bg-gray-300"
          >
            강의 (최종 승인) →
          </Link>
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

        {/* Requests */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            승인 요청 목록
          </h2>
          <ComplaintTable
            complaints={requests}
            showActions={true}
            onStatusChange={handleStatusChange}
          />
        </div>
      </div>
    </AdminLayout>
  );
}

export default ProfessorDashboard;