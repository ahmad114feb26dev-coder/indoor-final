import api, { setAccessToken } from "./api";

export const authApi = {
  register: async (data) => {
    const res = await api.post("/auth/register", data);
    return res.data;
  },
  verifyOtp: async (data) => {
    const res = await api.post("/auth/verify-otp", data);
    if (res.data.accessToken) {
      setAccessToken(res.data.accessToken);
    }
    return res.data;
  },
  resendOtp: async (data) => {
    const res = await api.post("/auth/resend-otp", data);
    return res.data;
  },
  login: async (credentials) => {
    const res = await api.post("/auth/login", credentials);
    if (res.data.accessToken) {
      setAccessToken(res.data.accessToken);
    }
    return res.data;
  },
  logout: async () => {
    const res = await api.post("/auth/logout");
    setAccessToken(null);
    return res.data;
  },
  getMe: async () => {
    const res = await api.get("/auth/me");
    return res.data;
  },
  updateMe: async (data) => {
    const res = await api.put("/auth/me", data);
    return res.data;
  },
};
