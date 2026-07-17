import api from "./axios";

export const sendMessage = (data) => api.post("/Messages/send", data);

export const getConversation = (userId, params = {}) =>
  api.get(`/Messages/${userId}`, { params });

export const getAllConversations = () => api.get("/Messages/conversations");

export const markMessagesAsRead = (userId) => api.patch(`/Messages/${userId}/read`);