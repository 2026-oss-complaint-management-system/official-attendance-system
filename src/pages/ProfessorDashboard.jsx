import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";
import StatCard from "../components/StatCard";
import ComplaintTable from "../components/ComplaintTable";
import { getAllComplaints, getStatistics, updateComplaintStatus } from "../services/mockApi";
// Professor Dashboard page
function ProfessorDashboard() {
  const [stats, setStats] = useState(null);
  const [requests, setRequests] = useState([]); // 교수님은 전체 요청을 확인
  const [loading, setLoading] = useState(true);


    useEffect(() => {
        const fetchData = async () => {
            try {
                const statsData = await getStatistics();
                setStats(statsData);

                const complaintsData = await getAllComplaints();
                setRequests(complaintsData);
            } catch (error){
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData(); // 함수 실행
    }, []); // 처음 한 번만 불러오도록 빈 배열 넣음

    const handleStatusChange = async(id, newStatus) =>{
        try{
            await updateComplaintStatus(id, newStatus);
            setRequests((prev) =>
                prev.map((req)=>(req.id===id ? {...req, status: newStatus} : req))
            );
        } catch(error) {
            console.error("Error fetching data:", error);
        }
    }


    if (loading) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <p className="text-gray-600">Loading...</p>
        </div>
      </AdminLayout>
    );
  }

  return(
    <AdminLayout>
      <div className="space-y-8">
        <h1 className="section-title">Team Professor Dashboard</h1>
        <div className="flex gap-2">
            <span className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium">
                Team (Initial Approval)
            </span>
            <Link
                to="/admin-dashboard"
                className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 font-medium hover:bg-gray-300"
                >
                ← Course (Final Approval)
                </Link>
        </div>

        {/* Statistics Section */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Total Requests"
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

        {/* Requests */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Requests
          </h2>
          {/*교수님은 처리 버튼을 넣어줌 */}
          <ComplaintTable complaints={requests} showActions={true} onStatusChange={handleStatusChange}/>
        </div>
      </div>
    </AdminLayout>
  );
}



export default ProfessorDashboard;