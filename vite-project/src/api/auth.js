import api from "./axios";

export const RegisterUser = (data) => api.post("/user/Registeruser", data);

export const LoginUser = (data) => api.post("/user/Login", data);

export const logoutUser = () => api.post("/user/logout");

export const getCurrentUser = () => api.get("/user/me");

export const updateProfile = (data) => api.patch("/user/update-Profile", data);

export const updateAvatar = (formData) =>
  api.patch("/user/update-avatar", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const updateResume = (formData) =>
  api.patch("/user/update-resume", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const changePassword = (data) => api.post("/user/change-password", data);

export const searchUsers = (params) => api.get("/user/search", { params });

export const getUserById = (userId) => api.get(`/user/${userId}`);