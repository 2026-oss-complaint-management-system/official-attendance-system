import UserLayout from "../layouts/UserLayout";
import ProfileCard from "../components/ProfileCard";

// Profile page
function Profile() {
  const user = JSON.parse(localStorage.getItem("student_user") || "{}");

  return (
    <UserLayout>
      <div className="space-y-8">
        <h1 className="section-title">My Profile</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <ProfileCard
              name={user.name || "Student"}
              email={user.email || "student@example.com"}
              college={user.college || "Engineering"}
              department={user.department || "CSE"}
              role="Student"
            />
          </div>

          <div className="lg:col-span-2">
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Profile Information
              </h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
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
                    Email Address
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
                      College
                    </label>
                    <input
                      type="text"
                      value={user.college || ""}
                      disabled
                      className="w-full bg-gray-100"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Department
                    </label>
                    <input
                      type="text"
                      value={user.department || ""}
                      disabled
                      className="w-full bg-gray-100"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    Contact your administrator to update profile information.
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
