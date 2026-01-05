// context/AuthContext.jsx
import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import authService from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("Cloveo_User");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (err) {
      console.error("Failed to restore user", err);
      localStorage.removeItem("Cloveo_User");
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (payload) => {
    return toast.promise(authService.login(payload), {
      success: (res) => {
        setUser(res.user);
        localStorage.setItem("Cloveo_User", JSON.stringify(res.user));
        return "Login successful 🎉";
      },
      error: (err) => err?.response?.data?.message || "Invalid Credentials",
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("Cloveo_User");
    toast.success("Logged out");
  };

  const value = {
    user,
    role: user?.role || null,
    isAuthenticated: !!user,
    isAdmin: user?.role === "admin",
    loading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/* ---------------- HOOK ---------------- */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
};
