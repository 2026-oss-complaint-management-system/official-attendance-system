import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";
import ComplaintDetail from "../components/ComplaintDetail";
import ComplaintTable from "../components/ComplaintTable";
import StatCard from "../components/StatCard";
import {
  getAllComplaints,
  updateComplaintStatus,
  addProfessorCourse,
} from "../services/mockApi";

function AdminDashboard() {
  const [allMyCourseComplaints, setAllMyCourseComplaints] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedRequest, setSelectedRequest] = useState(null);

  const [newCategory, setNewCategory] = useState("전공");
  const [newCourseName, setNewCourseName] = useState("");
  const [newSection, setNewSection] = useState("01");
  const [courseMsg, setCourseMsg] = useState("");

  const currentProfessor = JSON.parse(
    localStorage.getItem("admin_user") || "{}"
  );

  const fetchData = async () => {
    try {
      const complaintsData = await getAllComplaints();
      const forwardedMyCourses = complaintsData.filter((c) => {
        if (c.status === "Pending") return false;
        if (!currentProfessor.name) return true;
        const classes = c.classes || [];
        for (let index = 0; index < classes.length; index++) {
          const course = classes[index];
          if (course && course.professor === currentProfessor.name) return true;
        }
        return false;
      });

      setAllMyCourseComplaints(forwardedMyCourses);
      setComplaints(forwardedMyCourses);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [currentProfessor.name]);

  useEffect(() => {
    if (statusFilter) {
      setComplaints(
        allMyCourseComplaints.filter((c) => c.status === statusFilter)
      );
    } else {
      setComplaints(allMyCourseComplaints);
    }
  }, [statusFilter, allMyCourseComplaints]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateComplaintStatus(id, newStatus);
      setAllMyCourseComplaints((prev) =>
        prev.map((c) => (c.id === id ? { ...c, status: newStatus } : c))
      );
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const handleAddCourse = async (e) => {
    e.preventDefault();
    if (!newCourseName.trim()) return;

    await addProfessorCourse({
      category: newCategory,
      courseName: newCourseName,
      section: newSection,
      professor: currentProfessor.name || "담당 교수",
    });

    setCourseMsg(
      `"${newCourseName} (${newSection}분반)" 수업이 추가되어 학생 신청 폼에 반영되었습니다.`
    );
    setNewCourseName("");
    setNewSection("01");
    setTimeout(() => setCourseMsg(""), 4000);
  };

  const stats = {
    total: allMyCourseComplaints.length,
    pending: allMyCourseComplaints.filter((c) => c.status === "In Progress").length,
    resolved: allMyCourseComplaints.filter((c) => c.status === "Resolved").length,
    rejected: allMyCourseComplaints.filter((c) => c.status === "Rejected").length,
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
            공인출석계 현황 (강의) — {currentProfessor.name || "교수"} 교수님
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            팀 교수의 1차 승인을 거친 본인 담당 강의의 최종 승인 대상 내역만 표시됩니다.
          </p>
        </div>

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

        <div className="card">
          <h2 className="text-lg font-bold text-gray-900 mb-3">
            담당 강의 추가 (학생 신청 폼 자동 반영)
          </h2>
          <form
            onSubmit={handleAddCourse}
            className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                이수구분
              </label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="w-full"
              >
                <option value="전공">전공</option>
                <option value="교양">교양</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                과목명
              </label>
              <input
                type="text"
                value={newCourseName}
                onChange={(e) => setNewCourseName(e.target.value)}
                placeholder="예: 소프트웨어공학"
                required
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                분반
              </label>
              <input
                type="text"
                value={newSection}
                onChange={(e) => setNewSection(e.target.value)}
                placeholder="예: 01"
                required
                className="w-full"
              />
            </div>
            <button type="submit" className="btn-primary py-2.5">
              + 수업 등록
            </button>
          </form>
          {courseMsg && (
            <p className="mt-3 text-sm text-green-700 font-medium">{courseMsg}</p>
          )}
        </div>

        {/* Statistics Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="내 강의 전체" value={stats.total} icon="📋" color="primary" />
          <StatCard title="최종 승인 대기" value={stats.pending} icon="⏳" color="warning" />
          <StatCard title="최종 승인 완료" value={stats.resolved} icon="✅" color="success" />
          <StatCard title="반려" value={stats.rejected} icon="❌" color="danger" />
        </div>

        {/* Filters Section */}
        <div className="card">
          <h2 className="text-lg font-bold text-gray-900 mb-4">신청 상태 필터</h2>
          <div className="max-w-md">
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
            내 강의 승인 요청 목록
          </h2>
          <ComplaintTable
            complaints={complaints}
            showActions={true}
            onStatusChange={handleStatusChange}
            onSelectRequest={setSelectedRequest}
            loading={loading}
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

export default AdminDashboard;
