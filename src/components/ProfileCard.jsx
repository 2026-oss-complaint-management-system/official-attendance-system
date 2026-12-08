// ProfileCard component for displaying user/student information
function ProfileCard({ name, email, studentId, rc, major1, role = "학생" }) {
  return (
    <div className="card max-w-md">
      <div className="flex items-center mb-6">
        <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white font-bold text-2xl">
          {name ? name[0] : "학"}
        </div>
        <div className="ml-4">
          <h2 className="text-xl font-bold text-gray-900">{name}</h2>
          <p className="text-sm text-gray-600">{role}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="border-b border-gray-200 pb-3">
          <p className="text-xs text-gray-600 font-semibold">이메일</p>
          <p className="text-sm text-gray-900">{email}</p>
        </div>

        {studentId && (
          <div className="border-b border-gray-200 pb-3">
            <p className="text-xs text-gray-600 font-semibold">학번</p>
            <p className="text-sm text-gray-900">{studentId}</p>
          </div>
        )}

        {rc && (
          <div className="border-b border-gray-200 pb-3">
            <p className="text-xs text-gray-600 font-semibold">RC</p>
            <p className="text-sm text-gray-900">{rc}</p>
          </div>
        )}

        {major1 && (
          <div>
            <p className="text-xs text-gray-600 font-semibold">1전공</p>
            <p className="text-sm text-gray-900">{major1}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProfileCard;