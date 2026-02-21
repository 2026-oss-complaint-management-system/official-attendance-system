// ProfileCard component for displaying user/student information
function ProfileCard({ name, email, college, department, role = "Student" }) {
  return (
    <div className="card max-w-md">
      <div className="flex items-center mb-6">
        <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white font-bold text-2xl">
          {name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </div>
        <div className="ml-4">
          <h2 className="text-xl font-bold text-gray-900">{name}</h2>
          <p className="text-sm text-gray-600">{role}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="border-b border-gray-200 pb-3">
          <p className="text-xs text-gray-600 uppercase font-semibold">Email</p>
          <p className="text-sm text-gray-900">{email}</p>
        </div>

        {college && (
          <div className="border-b border-gray-200 pb-3">
            <p className="text-xs text-gray-600 uppercase font-semibold">
              College
            </p>
            <p className="text-sm text-gray-900">{college}</p>
          </div>
        )}

        {department && (
          <div>
            <p className="text-xs text-gray-600 uppercase font-semibold">
              Department
            </p>
            <p className="text-sm text-gray-900">{department}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProfileCard;
