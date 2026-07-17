import api from "./axios";

export const sendMessage = (data) => api.post("/messages/send", data);

export const getConversation = (userId, params = {}) =>
  api.get(`/messages/${userId}`, { params });

export const getAllConversations = () => api.get("/messages/conversations");

export const markmessagesAsRead = (userId) => api.patch(`/messages/${userId}/read`);