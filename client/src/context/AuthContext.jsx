import React, { createContext, useContext, useState, useEffect } from "react";
import { authApi } from "../services/authApi";
import { setAccessToken } from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuthStatus = async () => {
    try {
      // First attempt to refresh token via httpOnly cookie
      const refreshRes = await fetch("/api/auth/refresh", {
        method: "POST",
        credentials: "include",
      });

      if (refreshRes.ok) {
        const refreshData = await refreshRes.json();
        if (refreshData.accessToken) {
          setAccessToken(refreshData.accessToken);
          const meData = await authApi.getMe();
          if (meData.success) {
            setUser(meData.user);
          }
        }
      }
    } catch (error) {
      console.log("No active auth session found.");
      setUser(null);
      setAccessToken(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const login = async (email, password) => {
    const data = await authApi.login({ email, password });
    if (data.success && data.user) {
      setUser(data.user);
    }
    return data;
  };

  const register = async (name, email, phone, password) => {
    return await authApi.register({ name, email, phone, password });
  };

  const verifyOtp = async (email, otp) => {
    const data = await authApi.verifyOtp({ email, otp });
    if (data.success && data.user) {
      setUser(data.user);
    }
    return data;
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      setUser(null);
      setAccessToken(null);
    }
  };

  const updateProfile = async (updateData) => {
    const data = await authApi.updateMe(updateData);
    if (data.success && data.user) {
      setUser(data.user);
    }
    return data;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        verifyOtp,
        logout,
        updateProfile,
        checkAuthStatus,
        isAdmin: user?.role === "admin",
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
