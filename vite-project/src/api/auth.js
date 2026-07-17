import api from "./axios";

export const registerUser = (data) => api.post("/user/registeruser", data);

export const loginUser = (data) => api.post("/user/login", data);

export const logoutUser = () => api.post("/user/logout");

export const getCurrentUser = () => api.get("/user/me");

export const updateprofile = (data) => api.patch("/user/update-profile", data);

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