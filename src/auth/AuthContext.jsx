import { createContext, useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // LOGIN FUNCTION
  const login = async (username, password) => {
    try {
      const res = await axios.post("/users/login", { username, password });
      setUser(res.data);

      // ROLE BASED REDIRECT
      if (res.data.role === "ADMIN") navigate("/admin");
      else if (res.data.role === "DOCTOR") navigate("/doctor");
      else if (res.data.role === "PATIENT") navigate("/patient");

    } catch (err) {
      console.error(err);
      alert("Login failed: " + (err.response?.data?.message || err.message));
    }
  };

  // LOGOUT FUNCTION
  const logout = () => {
    setUser(null);
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
