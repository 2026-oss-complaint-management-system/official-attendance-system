import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";
import StatCard from "../components/StatCard";
import ComplaintDetail from "../components/ComplaintDetail";
import ComplaintTable from "../components/ComplaintTable";
import { getAllComplaints, updateComplaintStatus } from "../services/mockApi";

function ProfessorDashboard() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState(null);

  const currentProfessor = JSON.parse(
    localStorage.getItem("admin_user") || "{}",
  );
  const professorId = currentProfessor.id;
  const professorName = currentProfessor.name;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const complaintsData = await getAllComplaints();
        const myTeamRequests = complaintsData.filter((request) => {
          if (request.teamProfessorId && professorId != null) {
            return request.teamProfessorId === `prof-${professorId}`;
          }
          if (!professorName) return false;
          return request.teamProfessor === professorName;
        });

        setRequests(myTeamRequests);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [professorId, professorName]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateComplaintStatus(id, newStatus);
      setRequests((prev) =>
        prev.map((req) =>
          req.id === id ? { ...req, status: newStatus } : req,
        ),
      );
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const stats = {
    total: requests.length,
    pending: requests.filter((c) => c.status === "Pending").length,
    inProgress: requests.filter((c) => c.status === "In Progress").length,
    resolved: requests.filter((c) => c.status === "Resolved").length,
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
        <div>
          <h1 className="section-title">
            공인출석계 현황 (팀) — {currentProfessor.name || "교수"} 교수님
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            소속 RC: {currentProfessor.RC || "-"} | 본인에게 제출된 1차 승인
            대상 내역만 표시됩니다.
          </p>
        </div>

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

        {/* Requests */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            내 팀 승인 요청 목록
          </h2>
          <ComplaintTable
            complaints={requests}
            showActions={true}
            onStatusChange={handleStatusChange}
            onSelectRequest={setSelectedRequest}
          />
        </div>
      </div>
      {selectedRequest && (
        <ComplaintDetail
          key={selectedRequest.id}
          request={selectedRequest}
          onClose={() => setSelectedRequest(null)}
        />
      )}
    </AdminLayout>
  );
}

export default ProfessorDashboard;
