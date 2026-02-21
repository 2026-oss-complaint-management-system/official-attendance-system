import { useState, useEffect } from "react";
import UserLayout from "../layouts/UserLayout";
import StatCard from "../components/StatCard";
import ComplaintTable from "../components/ComplaintTable";
import { getAllComplaints, getStatistics } from "../services/mockApi";

// Student Dashboard page
function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recentComplaints, setRecentComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statsData = await getStatistics();
        setStats(statsData);

        const complaintsData = await getAllComplaints();
        setRecentComplaints(complaintsData.slice(0, 5));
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
          <p className="text-gray-600">Loading...</p>
        </div>
      </UserLayout>
    );
  }

  return (
    <UserLayout>
      <div className="space-y-8">
        <h1 className="section-title">Dashboard</h1>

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

        {/* Recent Complaints */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Recent Complaints
          </h2>
          <ComplaintTable complaints={recentComplaints} showActions={false} />
        </div>
      </div>
    </UserLayout>
  );
}

export default Dashboard;
