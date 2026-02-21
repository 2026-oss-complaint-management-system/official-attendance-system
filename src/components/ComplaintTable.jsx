import StatusBadge from "./StatusBadge";

// ComplaintTable component
function ComplaintTable({
  complaints,
  showActions = false,
  onStatusChange,
  onDelete,
  loading = false,
}) {
  const handleStatusChange = (id, newStatus) => {
    if (onStatusChange) {
      onStatusChange(id, newStatus);
    }
  };

  const handleDelete = (id) => {
    if (onDelete && window.confirm("Are you sure you want to delete this complaint?")) {
      onDelete(id);
    }
  };

  if (complaints.length === 0) {
    return (
      <div className="card text-center py-8">
        <p className="text-gray-600">No complaints found.</p>
      </div>
    );
  }

  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-4 font-semibold text-gray-900">
              Title
            </th>
            <th className="text-left py-3 px-4 font-semibold text-gray-900">
              College
            </th>
            <th className="text-left py-3 px-4 font-semibold text-gray-900">
              Priority
            </th>
            <th className="text-left py-3 px-4 font-semibold text-gray-900">
              Status
            </th>
            {showActions && (
              <th className="text-left py-3 px-4 font-semibold text-gray-900">
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {complaints.map((complaint) => (
            <tr key={complaint.id} className="border-b border-gray-200 hover:bg-light-bg">
              <td className="py-4 px-4">
                <div>
                  <p className="font-medium text-gray-900">{complaint.title}</p>
                  <p className="text-xs text-gray-600 truncate">
                    {complaint.description}
                  </p>
                </div>
              </td>
              <td className="py-4 px-4 text-gray-700">{complaint.college}</td>
              <td className="py-4 px-4">
                <span
                  className={`px-2 py-1 rounded text-xs font-medium ${
                    complaint.priority === "High"
                      ? "bg-red-100 text-red-800"
                      : complaint.priority === "Medium"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-green-100 text-green-800"
                  }`}
                >
                  {complaint.priority}
                </span>
              </td>
              <td className="py-4 px-4">
                {showActions ? (
                  <select
                    value={complaint.status}
                    onChange={(e) => handleStatusChange(complaint.id, e.target.value)}
                    className="text-sm border border-gray-300 rounded px-2 py-1"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                ) : (
                  <StatusBadge status={complaint.status} />
                )}
              </td>
              {showActions && (
                <td className="py-4 px-4">
                  <button
                    onClick={() => handleDelete(complaint.id)}
                    disabled={loading}
                    className="btn-danger text-xs px-3 py-1 disabled:opacity-50"
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ComplaintTable;
