import { useState } from "react";

const rcList = ["열송학사", "손양원", "카이퍼", "카마이클", "장기려", "토레이"];

const teamProfessors = [
  { id: "team-1", rc: "열송학사", name: "이예찬" },
  { id: "team-2", rc: "예시 RC", name: "예시 팀 교수" },
];

const courses = [
  { id: "oss", category: "전공", name: "Open Source Studio" },
  { id: "architecture", category: "전공", name: "Computer Architecture" },
  { id: "writing", category: "교양", name: "Great Writing" },
];

const sections = [
  { id: "oss-01", courseId: "oss", number: "01", professor: "예시 교수 A" },
  { id: "oss-02", courseId: "oss", number: "02", professor: "예시 교수 B" },
  {
    id: "architecture-01",
    courseId: "architecture",
    number: "01",
    professor: "예시 교수 C",
  },
  {
    id: "writing-01",
    courseId: "writing",
    number: "01",
    professor: "예시 교수 D",
  },
];

function emptyClass(id) {
  return { id: id, category: "", courseId: "", sectionId: "" };
}

function ComplaintForm({ onSubmit, loading = false }) {
  const [rc, setRc] = useState("");
  const [teamProfessorId, setTeamProfessorId] = useState("");
  const [absenceDate, setAbsenceDate] = useState("");
  const [reason, setReason] = useState("");
  const [classes, setClasses] = useState([emptyClass(1)]);
  const [nextClassId, setNextClassId] = useState(2);

  const availableTeamProfessors = teamProfessors.filter(
    (professor) => professor.rc === rc,
  );

  function changeRc(e) {
    setRc(e.target.value);
    setTeamProfessorId("");
  }

  function changeClass(id, category, courseId, sectionId) {
    const updatedClasses = classes.map((item) => {
      if (item.id === id) {
        return {
          id: id,
          category: category,
          courseId: courseId,
          sectionId: sectionId,
        };
      }

      return item;
    });

    setClasses(updatedClasses);
  }

  function addClass() {
    setClasses([...classes, emptyClass(nextClassId)]);
    setNextClassId(nextClassId + 1);
  }

  function removeClass(id) {
    setClasses(classes.filter((item) => item.id !== id));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (reason.trim() === "") {
      alert("결석 사유를 입력해 주세요.");
      return;
    }

    const selectedTeamProfessor = teamProfessors.filter(
      (professor) => professor.id === teamProfessorId,
    )[0];

    const selectedClasses = classes.map((item) => {
      const course = courses.filter((course) => course.id === item.courseId)[0];
      const section = sections.filter(
        (section) => section.id === item.sectionId,
      )[0];

      return {
        category: item.category,
        courseId: course.id,
        courseName: course.name,
        sectionId: section.id,
        section: section.number,
        professor: section.professor,
      };
    });

    const form = e.currentTarget;

    await onSubmit({
      title: selectedClasses.map((item) => item.courseName).join(", "),
      description: reason.trim(),
      rc: rc,
      teamProfessorId: selectedTeamProfessor.id,
      teamProfessor: selectedTeamProfessor.name,
      absenceDate: absenceDate,
      classes: selectedClasses,
      attendanceDocument: form.elements.attendanceDocument.files[0],
      evidenceDocument: form.elements.evidenceDocument.files[0],
    });
  }

  return (
    <form onSubmit={handleSubmit} className="card max-w-2xl mx-auto space-y-5">
      <h2 className="section-title">새 공인출석계 제출</h2>

      <label className="block">
        RC
        <select className="w-full" value={rc} onChange={changeRc} required>
          <option value="">RC를 선택하세요</option>
          {rcList.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        팀 교수
        <select
          className="w-full"
          value={teamProfessorId}
          onChange={(e) => setTeamProfessorId(e.target.value)}
          required
        >
          <option value="">팀 교수를 선택하세요</option>
          {availableTeamProfessors.map((professor) => (
            <option key={professor.id} value={professor.id}>
              {professor.name}
            </option>
          ))}
        </select>
      </label>

      {classes.map((item, index) => {
        const availableCourses = courses.filter(
          (course) => course.category === item.category,
        );
        const availableSections = sections.filter(
          (section) => section.courseId === item.courseId,
        );
        const selectedSection = availableSections.filter(
          (section) => section.id === item.sectionId,
        )[0];

        return (
          <fieldset key={item.id} className="rounded border p-4 space-y-3">
            <legend>수업 {index + 1}</legend>

            <label className="block">
              이수구분
              <select
                className="w-full"
                value={item.category}
                onChange={(e) => changeClass(item.id, e.target.value, "", "")}
                required
              >
                <option value="">이수구분을 선택하세요</option>
                <option value="전공">전공</option>
                <option value="교양">교양</option>
              </select>
            </label>

            <label className="block">
              과목
              <select
                className="w-full"
                value={item.courseId}
                onChange={(e) =>
                  changeClass(item.id, item.category, e.target.value, "")
                }
                required
              >
                <option value="">과목을 선택하세요</option>
                {availableCourses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              분반
              <select
                className="w-full"
                value={item.sectionId}
                onChange={(e) =>
                  changeClass(
                    item.id,
                    item.category,
                    item.courseId,
                    e.target.value,
                  )
                }
                required
              >
                <option value="">분반을 선택하세요</option>
                {availableSections.map((section) => (
                  <option key={section.id} value={section.id}>
                    {section.number}분반
                  </option>
                ))}
              </select>
            </label>

            <p>
              담당 수업 교수 · {selectedSection && selectedSection.professor}
            </p>

            {classes.length > 1 && (
              <button type="button" onClick={() => removeClass(item.id)}>
                이 수업 삭제
              </button>
            )}
          </fieldset>
        );
      })}

      <button type="button" onClick={addClass}>
        + 수업 추가하기
      </button>

      <label className="block">
        결석일
        <input
          className="w-full"
          type="date"
          value={absenceDate}
          onChange={(e) => setAbsenceDate(e.target.value)}
          required
        />
      </label>

      <label className="block">
        결석 사유
        <textarea
          className="w-full"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          rows="4"
          required
        />
      </label>

      <label className="block">
        공인출석계 문서
        <input type="file" name="attendanceDocument" accept=".pdf,image/*" />
      </label>

      <label className="block">
        증빙자료
        <input type="file" name="evidenceDocument" accept=".pdf,image/*" />
      </label>

      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full py-3"
      >
        공인출석계 제출
      </button>
    </form>
  );
}

export default ComplaintForm;
