import api from "./axios";

export const uploadResource = (formData) =>
  api.post("/Resources/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const getPublicResources = (params = {}) =>
  api.get("/Resources/public", { params });

export const shareResourceWithUser = (resourceId, targetUserId) =>
  api.post(`/Resources/${resourceId}/share`, { targetUserId });

export const getSharedResources = () => api.get("/Resources/shared");

export const deleteResource = (resourceId) => api.delete(`/Resources/${resourceId}`);

export const downloadResource = (resourceId) => api.get(`/Resources/${resourceId}/download`);