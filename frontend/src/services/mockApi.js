// Mock API service with CRUD operations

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

// Login (mock)
export const loginStudent = (email, password) => {
  // Mock validation
  if (email && password) {
    const studentData = {
      id: 1,
      name: email.split('@')[0],
      email: email,
      college: "Engineering",
      department: "CSE",
      role: "student",
    };
    return Promise.resolve(studentData);
  }
  return Promise.reject(new Error("Invalid credentials"));
};

// Admin login (mock)
export const loginAdmin = (email, password) => {
  // Mock validation
  if (email && password) {
    const adminData = {
      id: 1,
      name: "Admin User",
      email: email,
      role: "admin",
    };
    return Promise.resolve(adminData);
  }
  return Promise.reject(new Error("Invalid credentials"));
};
