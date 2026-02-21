import { useState } from "react";
import UserLayout from "../layouts/UserLayout";
import ComplaintForm from "../components/ComplaintForm";
import { createComplaint } from "../services/mockApi";

// RaiseComplaint page
function RaiseComplaint() {
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmitComplaint = async (formData) => {
    setLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem("student_user") || "{}");
      const complaintData = {
        ...formData,
        studentName: user.name || "Student",
        studentEmail: user.email || "student@example.com",
      };

      await createComplaint(complaintData);
      setSuccessMessage("Complaint submitted successfully!");

      // Clear message after 3 seconds
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (error) {
      console.error("Error submitting complaint:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <UserLayout>
      <div className="space-y-6">
        {successMessage && (
          <div className="bg-green-100 text-green-800 px-6 py-4 rounded-lg">
            {successMessage}
          </div>
        )}

        <ComplaintForm onSubmit={handleSubmitComplaint} loading={loading} />
      </div>
    </UserLayout>
  );
}

export default RaiseComplaint;
