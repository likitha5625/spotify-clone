import { createContext, useCallback, useContext, useMemo, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem("spotifyToken"));
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("spotifyUser");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const saveSession = useCallback((data) => {
    localStorage.setItem("spotifyToken", data.token);
    localStorage.setItem("spotifyUser", JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
  }, []);

  const signup = useCallback(async (formData) => {
    const { data } = await api.post("/auth/signup", formData);
    saveSession(data);
    return data;
  }, [saveSession]);

  const login = useCallback(async (formData) => {
    const { data } = await api.post("/auth/login", formData);
    saveSession(data);
    return data;
  }, [saveSession]);

  const logout = useCallback(() => {
    localStorage.removeItem("spotifyToken");
    localStorage.removeItem("spotifyUser");
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      token,
      user,
      signup,
      login,
      logout
    }),
    [token, user, signup, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
