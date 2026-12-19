import { useState } from "react";
import { useNavigate } from "react-router-dom";
import UserLayout from "../layouts/UserLayout";
import ComplaintForm from "../components/ComplaintForm";
import { createComplaint } from "../services/mockApi";

// RaiseComplaint page
function RaiseComplaint() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("student_user") || "{}");

  const handleSubmitComplaint = async (formData, evidenceFile) => {
    setLoading(true);
    try {
      const complaintData = {
        ...formData,
        studentName: user.name || "학생",
        studentEmail: user.email || "student@handong.ac.kr",
      };

      await createComplaint(complaintData, evidenceFile);
      alert("공인출석계가 성공적으로 제출되었습니다!");
      navigate("/dashboard");
    } catch (error) {
      console.error("Error submitting complaint:", error);
      alert("제출 중 오류가 발생했습니다. 다시 시도해 주세요.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <UserLayout>
      <div className="space-y-6">
        <ComplaintForm
          onSubmit={handleSubmitComplaint}
          loading={loading}
          defaultRc={user.RC || ""}
        />
      </div>
    </UserLayout>
  );
}

export default RaiseComplaint;
