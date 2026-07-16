import api from "./axios";

export const sendConnectionRequest = (data) => api.post("/connections/send", data);

export const respondToConnectionRequest = (connectionId, action) =>
  api.patch(`/connections/${connectionId}/respond`, { action });

export const getMyConnections = () => api.get("/connections/my-connections");

export const getPendingRequests = () => api.get("/connections/pending");

export const getSentRequests = () => api.get("/connections/sent");