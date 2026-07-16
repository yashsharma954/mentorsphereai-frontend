import api from "./axios";

export const uploadResource = (formData) =>
  api.post("/resources/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const getPublicResources = (params = {}) =>
  api.get("/resources/public", { params });

export const shareResourceWithUser = (resourceId, targetUserId) =>
  api.post(`/resources/${resourceId}/share`, { targetUserId });

export const getSharedResources = () => api.get("/resources/shared");

export const deleteResource = (resourceId) => api.delete(`/resources/${resourceId}`);

export const downloadResource = (resourceId) => api.get(`/resources/${resourceId}/download`);