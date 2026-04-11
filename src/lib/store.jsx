import { createContext, useContext, useState, useEffect } from "react";
import {
  registerUser,
  loginUser,
  getCourses,
  getAssignments,
  getSubmissions
} from "./data";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState([]);

  // ================= LOAD DATA =================
  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    try {
      const c = await getCourses();
      const a = await getAssignments();
      const s = await getSubmissions();

      setCourses(c || []);
      setAssignments(a || []);
      setSubmissions(s || []);
    } catch (err) {
      console.error("Error loading data", err);
    }
  };

  // ================= AUTH =================

  const register = async (name, email, password, role) => {
    try {
      const res = await registerUser({ name, email, password, role });
      setUser(res);
      localStorage.setItem("user", JSON.stringify(res));
      return { success: true };
    } catch (err) {
      return { success: false, error: "Registration failed" };
    }
  };

  const login = async (email, password) => {
    try {
      const res = await loginUser({ email, password });
      setUser(res);
      localStorage.setItem("user", JSON.stringify(res));
      return { success: true };
    } catch (err) {
      return { success: false, error: "Invalid credentials" };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AppContext.Provider
      value={{
        user,
        courses,
        assignments,
        submissions,
        register,
        login,
        logout,
        reload: loadAll
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);