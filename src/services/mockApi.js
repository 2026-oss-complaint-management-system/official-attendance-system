// Mock API service with CRUD operations
const studentUrl = "https://6adea6fe4e88f1bba4a53bab.mockapi.io/student";
const professorUrl = "https://6adea6fe4e88f1bba4a53bab.mockapi.io/professor";

const STORAGE_KEY = "attendance_complaints";

// Initial mock data (공인출석계 예시 데이터)
const initialComplaints = [
  {
    id: 1,
    title: "질병(급성 장염)으로 인한 공인출석 인정 신청",
    description: "병원 진료 및 의사 소견서에 따른 당일 수업 결석 사유서 제출합니다.",
    category: "질병/입원",
    priority: "High",
    status: "Pending",
    rc: "토레이",
    teamProfessor: "이예찬",
    absenceDate: "2026-12-03",
    classes: [
      { courseName: "Open Source Studio", section: "01분반", professor: "예시 교수 A" },
      { courseName: "컴퓨터 네트워크", section: "02분반", professor: "예시 교수 B" },
    ],
    images: [],
    studentName: "김한동",
    studentEmail: "student1@handong.ac.kr",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 2,
    title: "SW중심대학 해커톤 본선 참가 공인출석 신청",
    description: "학부 추천 교외 공식 대회 본선 진출로 인한 결석 공문 첨부합니다.",
    category: "공식행사/대회",
    priority: "Medium",
    status: "In Progress",
    rc: "손양원",
    teamProfessor: "이예찬",
    absenceDate: "2026-12-01",
    classes: [
      { courseName: "Open Source Studio", section: "01분반", professor: "예시 교수 A" },
    ],
    images: [],
    studentName: "이새섬",
    studentEmail: "student2@handong.ac.kr",
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 3,
    title: "예비군 훈련 참석 공인출석 신청",
    description: "학생 예비군 기본훈련 참석 필증 첨부합니다.",
    category: "병역/예비군",
    priority: "Low",
    status: "Resolved",
    rc: "카이퍼",
    teamProfessor: "박교수",
    absenceDate: "2026-11-26",
    classes: [
      { courseName: "웹서비스개발", section: "01분반", professor: "예시 교수 B" },
    ],
    images: [],
    studentName: "박갈렙",
    studentEmail: "student3@handong.ac.kr",
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 4,
    title: "개인 사유 결석 공인출석 신청",
    description: "증빙 서류 미첨부로 인한 반려 건입니다.",
    category: "기타",
    priority: "Low",
    status: "Rejected",
    rc: "열송학사",
    teamProfessor: "이예찬",
    absenceDate: "2026-11-29",
    classes: [
      { courseName: "공학설계입문", section: "03분반", professor: "예시 교수 A" },
    ],
    images: [],
    studentName: "최바울",
    studentEmail: "student4@handong.ac.kr",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// localStorage에서 신청서 목록 불러오기 (없으면 초기 예시 데이터 세팅)
const loadComplaints = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error("Failed to load complaints from localStorage:", e);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialComplaints));
  return [...initialComplaints];
};

const saveComplaints = (list) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
};

let complaints = loadComplaints();

// Get all complaints
export const getAllComplaints = () => {
  complaints = loadComplaints();
  return Promise.resolve([...complaints]);
};

// Get complaint by ID
export const getComplaintById = (id) => {
  complaints = loadComplaints();
  const complaint = complaints.find((c) => String(c.id) === String(id));
  return Promise.resolve(complaint || null);
};

// Get complaints for a specific student
export const getStudentComplaints = (studentEmail) => {
  complaints = loadComplaints();
  return Promise.resolve(
    complaints.filter((c) => c.studentEmail === studentEmail)
  );
};

// Create new complaint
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

// Update complaint status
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

// Delete complaint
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

// Filter complaints
export const filterComplaints = (filters) => {
  complaints = loadComplaints();
  let filtered = [...complaints];

  if (filters.status) {
    filtered = filtered.filter((c) => c.status === filters.status);
  }

  if (filters.category) {
    filtered = filtered.filter((c) => c.category === filters.category);
  }

  if (filters.priority) {
    filtered = filtered.filter((c) => c.priority === filters.priority);
  }

  return Promise.resolve(filtered);
};

// Get statistics
export const getStatistics = () => {
  complaints = loadComplaints();
  const stats = {
    total: complaints.length,
    pending: complaints.filter((c) => c.status === "Pending").length,
    inProgress: complaints.filter((c) => c.status === "In Progress").length,
    resolved: complaints.filter((c) => c.status === "Resolved").length,
    rejected: complaints.filter((c) => c.status === "Rejected").length,
  };
  return Promise.resolve(stats);
};

async function loginUser(url, email, password, role) {
  const res = await fetch(url);

  if (res.ok === false) {
    throw new Error("계정 목록을 불러오지 못했습니다.");
  }

  const users = await res.json();
  const loginEmail = email.trim().toLowerCase();

  for (let i = 0; i < users.length; i++) {
    const user = users[i];

    if (user.email === loginEmail && user.password === password) {
      const { password: _, ...safeUser } = user;
      return {
        ...safeUser,
        role: role,
      };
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
  let url = studentUrl;

  if (role === "admin") {
    url = professorUrl;
  }

  const res = await fetch(url);

  if (res.ok === false) {
    throw new Error("계정 목록을 불러오지 못했습니다.");
  }

  const users = await res.json();

  for (let i = 0; i < users.length; i++) {
    if (users[i].email === data.email) {
      throw new Error("이미 가입한 이메일입니다.");
    }
  }

  const result = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (result.ok === false) {
    throw new Error("회원가입에 실패했습니다.");
  }
}