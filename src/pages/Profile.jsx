import UserLayout from "../layouts/UserLayout";
import ProfileCard from "../components/ProfileCard";

// Profile page (학생 프로필 페이지)
function Profile() {
  const user = JSON.parse(localStorage.getItem("student_user") || "{}");

  return (
    <UserLayout>
      <div className="space-y-8">
        <h1 className="section-title">프로필</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <ProfileCard
              name={user.name || "학생"}
              email={user.email || "-"}
              studentId={user.studentId}
              rc={user.RC}
              major1={user.major1}
              role="학생"
            />
          </div>

          <div className="lg:col-span-2">
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                내 정보
              </h2>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      이름
                    </label>
                    <input
                      type="text"
                      value={user.name || ""}
                      disabled
                      className="w-full bg-gray-100"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      학번
                    </label>
                    <input
                      type="text"
                      value={user.studentId || ""}
                      disabled
                      className="w-full bg-gray-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    이메일
                  </label>
                  <input
                    type="email"
                    value={user.email || ""}
                    disabled
                    className="w-full bg-gray-100"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      RC
                    </label>
                    <input
                      type="text"
                      value={user.RC || ""}
                      disabled
                      className="w-full bg-gray-100"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      학기
                    </label>
                    <input
                      type="text"
                      value={user.semester ? `${user.semester}학기` : ""}
                      disabled
                      className="w-full bg-gray-100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      1전공
                    </label>
                    <input
                      type="text"
                      value={user.major1 || ""}
                      disabled
                      className="w-full bg-gray-100"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      2전공
                    </label>
                    <input
                      type="text"
                      value={user.major2 || "없음"}
                      disabled
                      className="w-full bg-gray-100"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    프로필 정보 수정이 필요한 경우 관리자에게 문의하세요.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </UserLayout>
  );
}

export default Profile;