import api from "./axios";

export const sendConnectionRequest = (data) => api.post("/Connections/send", data);

export const respondToConnectionRequest = (connectionId, action) =>
  api.patch(`/Connections/${connectionId}/respond`, { action });

export const getMyConnections = () => api.get("/Connections/my-Connections");

export const getPendingRequests = () => api.get("/Connections/pending");

export const getSentRequests = () => api.get("/Connections/sent");