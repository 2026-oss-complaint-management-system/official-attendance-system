import { useState, useEffect } from "react";
import { getAcademicOptions } from "../services/mockApi";

const rcList = ["열송학사", "손양원", "카이퍼", "카마이클", "장기려", "토레이"];

function emptyClass(id) {
  return { id, category: "", courseId: "", sectionId: "" };
}

function ComplaintForm({ onSubmit, loading = false, defaultRc = "" }) {
  const [rc, setRc] = useState(defaultRc);
  const [teamProfessorId, setTeamProfessorId] = useState("");
  const [absenceDate, setAbsenceDate] = useState("");
  const [holidayName, setHolidayName] = useState("");
  const [holidayError, setHolidayError] = useState("");
  const [reason, setReason] = useState("");
  const [classes, setClasses] = useState([emptyClass(1)]);
  const [nextClassId, setNextClassId] = useState(2);

  const [teamProfessors, setTeamProfessors] = useState([]);
  const [courses, setCourses] = useState([]);
  const [sections, setSections] = useState([]);

  useEffect(() => {
    async function loadOptions() {
      const options = await getAcademicOptions();
      setTeamProfessors(options.teamProfessors);
      setCourses(options.courses);
      setSections(options.sections);
    }
    loadOptions();
  }, []);

  useEffect(() => {
    setHolidayName("");
    setHolidayError("");

    if (absenceDate === "") {
      return;
    }

    let active = true;

   async function loadHoliday() {
  try {
    const year = absenceDate.slice(0, 4);
    const response = await fetch(
      `https://date.nager.at/api/v3/PublicHolidays/${year}/KR`
    );

    if (!response.ok) {
      throw new Error("공휴일 조회 실패");
    }

    const holidays = await response.json();
    const holiday = holidays.find((item) => item.date === absenceDate);

    if (active && holiday) {
      setHolidayName(holiday.localName);
    }
  } catch {
    if (active) {
      setHolidayError("공휴일 정보를 불러오지 못했어요.");
    }
  }
}

    loadHoliday();

    return () => {
      active = false;
    };
  }, [absenceDate]);

  const availableTeamProfessors = teamProfessors.filter(
    (professor) => professor.rc === rc,
  );

  function changeRc(e) {
    setRc(e.target.value);
    setTeamProfessorId("");
  }

  function changeClass(id, category, courseId, sectionId) {
    setClasses(
      classes.map((item) =>
        item.id === id ? { id, category, courseId, sectionId } : item,
      ),
    );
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

    const selectedTeamProfessor = teamProfessors.find(
      (professor) => professor.id === teamProfessorId,
    );

    const selectedClasses = classes.map((item) => {
      const course = courses.find((c) => c.id === item.courseId);
      const section = sections.find((s) => s.id === item.sectionId);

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
    const evidenceFile = form.elements.evidenceDocument?.files?.[0];

    await onSubmit({
      title: selectedClasses.map((item) => item.courseName).join(", "),
      description: reason.trim(),
      rc,
      teamProfessorId: selectedTeamProfessor.id,
      teamProfessor: selectedTeamProfessor.name,
      absenceDate,
      classes: selectedClasses,
      evidenceFileName: evidenceFile ? evidenceFile.name : "",
    }, evidenceFile);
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
          <option value="">
            {rc
              ? availableTeamProfessors.length > 0
                ? "팀 교수를 선택하세요"
                : "해당 RC에 등록된 팀 교수가 없습니다"
              : "먼저 RC를 선택하세요"}
          </option>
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
        const selectedSection = availableSections.find(
          (section) => section.id === item.sectionId,
        );

        return (
          <fieldset key={item.id} className="rounded border p-4 space-y-3">
            <legend className="font-semibold px-1">수업 {index + 1}</legend>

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
                    {section.number}분반 ({section.professor} 교수님)
                  </option>
                ))}
              </select>
            </label>

            <p className="text-sm text-gray-600">
              담당 수업 교수 ·{" "}
              <span className="font-semibold text-gray-900">
                {selectedSection ? `${selectedSection.professor} 교수님` : "-"}
              </span>
            </p>

            {classes.length > 1 && (
              <button
                type="button"
                onClick={() => removeClass(item.id)}
                className="text-sm text-red-600 hover:underline"
              >
                이 수업 삭제
              </button>
            )}
          </fieldset>
        );
      })}

      <button
        type="button"
        onClick={addClass}
        className="text-sm font-semibold text-primary hover:underline"
      >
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
        {holidayName && <small role="status">공휴일 · {holidayName}</small>}
        {holidayError && <small role="status">{holidayError}</small>}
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
        증빙자료
        <input type="file" name="evidenceDocument" accept=".pdf,image/*" />
      </label>

      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full py-3"
      >
        {loading ? "제출 중..." : "공인출석계 제출"}
      </button>
    </form>
  );
}

export default ComplaintForm;
