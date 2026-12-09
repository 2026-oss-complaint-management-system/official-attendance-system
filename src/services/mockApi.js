// Mock API service with CRUD operations
const studentUrl = "https://6adea6fe4e88f1bba4a53bab.mockapi.io/student";
const professorUrl = "https://6adea6fe4e88f1bba4a53bab.mockapi.io/professor";

const STORAGE_KEY = "attendance_complaints";
const EXTRA_COURSES_KEY = "attendance_extra_courses";

// Initial mock data (공인출석계 예시 데이터)
const initialComplaints = [
  {
    id: 1,
    title: "Open Source Studio, 컴퓨터 네트워크",
    description: "병원 진료 및 의사 소견서에 따른 당일 수업 결석 사유서 제출합니다.",
    status: "Pending",
    rc: "열송학사",
    teamProfessor: "이예찬",
    absenceDate: "2026-12-03",
    classes: [
      { category: "전공", courseName: "Open Source Studio", section: "01", professor: "예시 교수 A" },
      { category: "전공", courseName: "컴퓨터 네트워크", section: "02", professor: "예시 교수 B" },
    ],
    studentName: "김한동",
    studentEmail: "student1@handong.ac.kr",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 2,
    title: "Open Source Studio",
    description: "학부 추천 교외 공식 대회 본선 진출로 인한 결석 공문 첨부합니다.",
    status: "In Progress",
    rc: "손양원",
    teamProfessor: "이예찬",
    absenceDate: "2026-12-01",
    classes: [
      { category: "전공", courseName: "Open Source Studio", section: "01", professor: "예시 교수 A" },
    ],
    studentName: "이새섬",
    studentEmail: "student2@handong.ac.kr",
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

const loadComplaints = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error("Failed to load complaints:", e);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialComplaints));
  return [...initialComplaints];
};

const saveComplaints = (list) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
};

let complaints = loadComplaints();

export const getAllComplaints = () => {
  complaints = loadComplaints();
  return Promise.resolve([...complaints]);
};

export const getComplaintById = (id) => {
  complaints = loadComplaints();
  return Promise.resolve(complaints.find((c) => String(c.id) === String(id)) || null);
};

export const getStudentComplaints = (studentEmail) => {
  complaints = loadComplaints();
  return Promise.resolve(complaints.filter((c) => c.studentEmail === studentEmail));
};

export const createComplaint = (complaintData) => {
  complaints = loadComplaints();
  const nextId =
    complaints.length > 0
      ? Math.max(...complaints.map((c) => Number(c.id) || 0)) + 1
      : 1;

  const newComplaint = {
    id: nextId,
    ...complaintData,
    status: "Pending",
    createdAt: new Date().toISOString(),
  };
  complaints.push(newComplaint);
  saveComplaints(complaints);
  return Promise.resolve(newComplaint);
};

export const updateComplaintStatus = (id, status) => {
  complaints = loadComplaints();
  const complaint = complaints.find((c) => String(c.id) === String(id));
  if (complaint) {
    complaint.status = status;
    saveComplaints(complaints);
    return Promise.resolve(complaint);
  }
  return Promise.reject(new Error("Complaint not found"));
};

export const deleteComplaint = (id) => {
  complaints = loadComplaints();
  const index = complaints.findIndex((c) => String(c.id) === String(id));
  if (index > -1) {
    complaints.splice(index, 1);
    saveComplaints(complaints);
    return Promise.resolve(true);
  }
  return Promise.reject(new Error("Complaint not found"));
};

export const filterComplaints = (filters) => {
  complaints = loadComplaints();
  let filtered = [...complaints];
  if (filters.status) {
    filtered = filtered.filter((c) => c.status === filters.status);
  }
  return Promise.resolve(filtered);
};

export const getStatistics = () => {
  complaints = loadComplaints();
  return Promise.resolve({
    total: complaints.length,
    pending: complaints.filter((c) => c.status === "Pending").length,
    inProgress: complaints.filter((c) => c.status === "In Progress").length,
    resolved: complaints.filter((c) => c.status === "Resolved").length,
    rejected: complaints.filter((c) => c.status === "Rejected").length,
  });
};

// --- 회원가입 & 로그인 ---

async function loginUser(url, email, password, role) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("계정 목록을 불러오지 못했습니다.");

  const users = await res.json();
  const loginEmail = email.trim().toLowerCase();

  for (let i = 0; i < users.length; i++) {
    const user = users[i];
    if (user.email === loginEmail && user.password === password) {
      const { password: _, ...safeUser } = user;
      return { ...safeUser, role };
    }
  }
  throw new Error("이메일 또는 비밀번호를 확인하세요.");
}

export async function loginStudent(email, password) {
  return await loginUser(studentUrl, email, password, "student");
}

export async function loginAdmin(email, password) {
  return await loginUser(professorUrl, email, password, "admin");
}

export async function registerUser(data, role) {
  const url = role === "admin" ? professorUrl : studentUrl;
  const res = await fetch(url);
  if (!res.ok) throw new Error("계정 목록을 불러오지 못했습니다.");

  const users = await res.json();
  if (users.some((u) => u.email === data.email)) {
    throw new Error("이미 가입한 이메일입니다.");
  }

  const result = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!result.ok) throw new Error("회원가입에 실패했습니다.");
}

// --- 교수 목록 & 수업(과목/분반) 동적 연동 ---

const loadExtraCourses = () => {
  try {
    return JSON.parse(localStorage.getItem(EXTRA_COURSES_KEY) || "[]");
  } catch {
    return [];
  }
};

// mockapi의 professor 데이터 + 추가된 수업들을 합쳐서 팀 교수 / 과목 / 분반 목록으로 변환
export async function getAcademicOptions() {
  let professors = [];
  try {
    const res = await fetch(professorUrl);
    if (res.ok) {
      professors = await res.json();
    }
  } catch (e) {
    console.error("Failed to fetch professors:", e);
  }

  // 1. 팀 교수 목록 (가입된 교수님 전원)
  const teamProfessors = professors.map((p) => ({
    id: `prof-${p.id}`,
    rc: p.RC || "",
    name: p.name,
  }));

  // 기본 예시 수업 + 가입 시 입력한 수업 + 대시보드에서 추가한 수업 병합
  const rawOfferings = [
    { category: "전공", courseName: "Open Source Studio", section: "01", professor: "예시 교수 A" },
    { category: "전공", courseName: "Computer Architecture", section: "01", professor: "예시 교수 B" },
    { category: "교양", courseName: "Great Writing", section: "01", professor: "예시 교수 C" },
  ];

  professors.forEach((p) => {
    if (p.majorclass && p.majorclass.trim()) {
      rawOfferings.push({
        category: "전공",
        courseName: p.majorclass.trim(),
        section: "01",
        professor: p.name,
      });
    }
    if (p.nonemajorclass && p.nonemajorclass.trim()) {
      rawOfferings.push({
        category: "교양",
        courseName: p.nonemajorclass.trim(),
        section: "01",
        professor: p.name,
      });
    }
  });

  const extraCourses = loadExtraCourses();
  extraCourses.forEach((item) => rawOfferings.push(item));

  // 중복 제거 후 courses / sections 형태로 구조화
  const courseMap = new Map();
  const sections = [];

  rawOfferings.forEach((item, idx) => {
    const courseKey = `${item.category}::${item.courseName}`;
    if (!courseMap.has(courseKey)) {
      courseMap.set(courseKey, {
        id: courseKey,
        category: item.category,
        name: item.courseName,
      });
    }
    sections.push({
      id: `sec-${idx}-${item.section}-${item.professor}`,
      courseId: courseKey,
      number: item.section,
      professor: item.professor,
    });
  });

  return {
    teamProfessors,
    courses: Array.from(courseMap.values()),
    sections,
  };
}

// 교수님이 대시보드에서 새 수업을 추가할 때 호출
export async function addProfessorCourse({ category, courseName, section, professor }) {
  const extraCourses = loadExtraCourses();
  const newItem = {
    category,
    courseName: courseName.trim(),
    section: section.trim() || "01",
    professor: professor.trim(),
  };
  extraCourses.push(newItem);
  localStorage.setItem(EXTRA_COURSES_KEY, JSON.stringify(extraCourses));
  return newItem;
}