// Mock API service with CRUD operations
const studentUrl = "https://6adea6fe4e88f1bba4a53bab.mockapi.io/student";
const professorUrl = "https://6adea6fe4e88f1bba4a53bab.mockapi.io/professor";

// Initial mock data
let complaints = [
  {
    id: 1,
    title: "Hostel Food Quality",
    description: "The quality of food in hostel mess has deteriorated significantly",
    college: "Engineering",
    department: "hostel",
    category: "Hostel",
    priority: "High",
    status: "Pending",
    images: [],
    studentName: "John Doe",
    studentEmail: "john@example.com",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: 2,
    title: "Lab Equipment Not Working",
    description: "Computers in computer lab are not functioning properly",
    college: "Engineering",
    department: "CSE",
    category: "Lab",
    priority: "Medium",
    status: "In Progress",
    images: [],
    studentName: "Jane Smith",
    studentEmail: "jane@example.com",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    id: 3,
    title: "Library Air Conditioning",
    description: "AC is not working properly in the library, temperature is too high",
    college: "Arts",
    department: "library",
    category: "Infrastructure",
    priority: "Low",
    status: "Resolved",
    images: [],
    studentName: "Mike Johnson",
    studentEmail: "mike@example.com",
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
  },
  {
    id: 4,
    title: "Exam Schedule Conflict",
    description: "Two exams scheduled at the same time",
    college: "Medical",
    department: "academic",
    category: "Academic",
    priority: "High",
    status: "Rejected",
    images: [],
    studentName: "Sarah Williams",
    studentEmail: "sarah@example.com",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
];

let nextComplaintId = 5;

// Get all complaints
export const getAllComplaints = () => {
  return Promise.resolve([...complaints]);
};

// Get complaint by ID
export const getComplaintById = (id) => {
  const complaint = complaints.find(c => c.id === id);
  return Promise.resolve(complaint || null);
};

// Get complaints for a specific student
export const getStudentComplaints = (studentEmail) => {
  return Promise.resolve(
    complaints.filter(c => c.studentEmail === studentEmail)
  );
};

// Create new complaint
export const createComplaint = (complaintData) => {
  const newComplaint = {
    id: nextComplaintId++,
    ...complaintData,
    status: "Pending",
    createdAt: new Date(),
  };
  complaints.push(newComplaint);
  return Promise.resolve(newComplaint);
};

// Update complaint status
export const updateComplaintStatus = (id, status) => {
  const complaint = complaints.find(c => c.id === id);
  if (complaint) {
    complaint.status = status;
    return Promise.resolve(complaint);
  }
  return Promise.reject(new Error("Complaint not found"));
};

// Delete complaint
export const deleteComplaint = (id) => {
  const index = complaints.findIndex(c => c.id === id);
  if (index > -1) {
    complaints.splice(index, 1);
    return Promise.resolve(true);
  }
  return Promise.reject(new Error("Complaint not found"));
};

// Filter complaints
export const filterComplaints = (filters) => {
  let filtered = [...complaints];
  
  if (filters.status) {
    filtered = filtered.filter(c => c.status === filters.status);
  }
  
  if (filters.college) {
    filtered = filtered.filter(c => c.college === filters.college);
  }
  
  if (filters.priority) {
    filtered = filtered.filter(c => c.priority === filters.priority);
  }
  
  return Promise.resolve(filtered);
};

// Get statistics
export const getStatistics = () => {
  const stats = {
    total: complaints.length,
    pending: complaints.filter(c => c.status === "Pending").length,
    inProgress: complaints.filter(c => c.status === "In Progress").length,
    resolved: complaints.filter(c => c.status === "Resolved").length,
    rejected: complaints.filter(c => c.status === "Rejected").length,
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
      return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: role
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
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (result.ok === false) {
    throw new Error("회원가입에 실패했습니다.");
  }
}