import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || " https://mentorsphere-backend.onrender.com/api/v1",
  withCredentials: true, // httpOnly cookies (accessToken/refreshToken) bhejne ke liye zaroori
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;