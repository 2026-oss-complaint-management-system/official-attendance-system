import { useState, useEffect } from "react";
import UserLayout from "../layouts/UserLayout";
import StatCard from "../components/StatCard";
import ComplaintTable from "../components/ComplaintTable";
import { getStudentComplaints, getStatistics } from "../services/mockApi";

// Student Dashboard page
function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recentComplaints, setRecentComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("student_user") || "{}");
        const complaintsData = await getStudentComplaints(user.email);
        const statsData = await getStatistics(complaintsData);
        setStats(statsData);
        setRecentComplaints(complaintsData.filter((complaint, index) => index < 5));
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <UserLayout>
        <div className="text-center py-12">
          <p className="text-gray-600">불러오는 중...</p>
        </div>
      </UserLayout>
    );
  }

  return (
    <UserLayout>
      <div className="space-y-8">
        <h1 className="section-title">나의 공인출석계 현황</h1>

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

        {/* Recent Complaints */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            최근 신청 내역
          </h2>
          <ComplaintTable complaints={recentComplaints} showActions={false} />
        </div>
      </div>
    </UserLayout>
  );
}

export default Dashboard;
