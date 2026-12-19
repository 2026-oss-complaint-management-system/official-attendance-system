function ComplaintDetail({ request, onClose }) {
  return (
    <section
      role="dialog"
      aria-labelledby="request-detail-title"
      className="card fixed inset-x-4 top-10 z-50 mx-auto max-h-[85vh] max-w-4xl overflow-y-auto shadow-xl"
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <h2 id="request-detail-title" className="section-title">
            공인출석계 상세
          </h2>
          <button type="button" className="btn-primary" onClick={onClose} autoFocus>
            닫기
          </button>
        </div>

        <dl className="grid gap-2 sm:grid-cols-2">
          <div><dt className="font-semibold">RC</dt><dd>{request.rc || "-"}</dd></div>
          <div><dt className="font-semibold">팀 교수</dt><dd>{request.teamProfessor || "-"}</dd></div>
          <div><dt className="font-semibold">결석일</dt><dd>{request.absenceDate || "-"}</dd></div>
        </dl>

        <div>
          <h3 className="font-semibold">결석 사유</h3>
          <p className="whitespace-pre-wrap break-words">{request.description || "-"}</p>
        </div>

        <div>
          <h3 className="font-semibold">신청 수업</h3>
          {request.classes && request.classes.length > 0 ? (
            <ul className="list-disc pl-5">
              {request.classes.map((course, index) => (
                <li key={index}>
                  {course.category} {course.courseName}
                  {course.section && ` · ${course.section}분반`}
                  {course.professor && ` · ${course.professor}`}
                </li>
              ))}
            </ul>
          ) : (
            <p>{request.title || "-"}</p>
          )}
        </div>

      </div>
    </section>
  );
}

export default ComplaintDetail;
