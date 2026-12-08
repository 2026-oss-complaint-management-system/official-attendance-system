import StatusBadge from "./StatusBadge";

// ComplaintTable component (공인출석계 목록 테이블)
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
    if (
      onDelete &&
      window.confirm("정말로 이 공인출석계 신청 내역을 삭제하시겠습니까?")
    ) {
      onDelete(id);
    }
  };

  if (complaints.length === 0) {
    return (
      <div className="card text-center py-8">
        <p className="text-gray-600">표시할 신청 내역이 없습니다.</p>
      </div>
    );
  }

  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-4 font-semibold text-gray-900">
              사유 및 내용
            </th>
            <th className="text-left py-3 px-4 font-semibold text-gray-900">
              신청자 (RC)
            </th>
            <th className="text-left py-3 px-4 font-semibold text-gray-900">
              결석일
            </th>
            <th className="text-left py-3 px-4 font-semibold text-gray-900">
              처리 상태
            </th>
            {showActions && (
              <th className="text-left py-3 px-4 font-semibold text-gray-900">
                관리
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {complaints.map((complaint) => (
            <tr
              key={complaint.id}
              className="border-b border-gray-200 hover:bg-light-bg"
            >
              <td className="py-4 px-4 max-w-xs">
                <div>
                  <p className="font-medium text-gray-900">{complaint.title}</p>
                  <p className="text-xs text-gray-600 truncate">
                    {complaint.description}
                  </p>
                </div>
              </td>
              <td className="py-4 px-4 text-gray-700">
                {complaint.studentName || "-"}
                {complaint.rc ? ` (${complaint.rc})` : ""}
              </td>
              <td className="py-4 px-4 text-gray-700">
                {complaint.absenceDate || "-"}
              </td>
              <td className="py-4 px-4">
                {showActions ? (
                  <select
                    value={complaint.status}
                    onChange={(e) =>
                      handleStatusChange(complaint.id, e.target.value)
                    }
                    className="text-sm border border-gray-300 rounded px-2 py-1"
                  >
                    <option value="Pending">승인 대기</option>
                    <option value="In Progress">1차 승인 완료</option>
                    <option value="Resolved">최종 승인 완료</option>
                    <option value="Rejected">반려</option>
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
                    삭제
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