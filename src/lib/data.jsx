import axios from "axios";

const API = "http://localhost:8080/api";

// ================= AUTH =================

export const registerUser = async (user) => {
  const res = await axios.post(`${API}/auth/register`, user);
  return res.data;
};

export const loginUser = async (user) => {
  const res = await axios.post(`${API}/auth/login`, user);
  return res.data;
};

// ================= COURSES =================

export const getCourses = async () => {
  const res = await axios.get(`${API}/courses`);
  return res.data;
};

export const createCourse = async (course) => {
  const res = await axios.post(`${API}/courses`, course);
  return res.data;
};

// ================= ASSIGNMENTS =================

export const getAssignments = async () => {
  const res = await axios.get(`${API}/assignments`);
  return res.data;
};

export const createAssignment = async (assignment) => {
  const res = await axios.post(`${API}/assignments`, assignment);
  return res.data;
};

// ================= SUBMISSIONS =================

export const getSubmissions = async () => {
  const res = await axios.get(`${API}/submission`);
  return res.data;
};

export const submitAssignment = async (formData) => {
  const res = await axios.post(`${API}/submission/upload`, formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  return res.data;
};

export const downloadFile = (filename) => {
  window.open(`${API}/submission/download/${filename}`);
};

// ================= GRADING =================

export const gradeSubmission = async (id, grade, feedback) => {
  const res = await axios.put(`${API}/submission/grade/${id}`, {
    grade,
    feedback
  });
  return res.data;
};