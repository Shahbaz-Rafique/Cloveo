import api from "./apiClient";

const authService = {
  signup: async (payload) => {
    const response = await api.post("/auth/signup", payload);
    return response.data;
  },

  login: async (payload) => {
    const response = await api.post("/auth/login", payload);
    return response.data;
  },

  verifyEmail: async (token) => {
    const res = await api.get(`/auth/verify-email/${token}`);
    return res.data;
  },

  forgotPassword: (email) => api.post("/auth/forgot-password", { email }),

  resetPassword: (token, payload) =>
    api.post(`/auth/reset-password/${token}`, payload),

  onboarding: (userId) =>
    api.post(`/auth/onboarding/${userId}`),
};

export default authService;
