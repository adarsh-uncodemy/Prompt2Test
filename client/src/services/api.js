import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

export const generateTest = (payload) =>
  api.post("/tests/generate", payload);

export const getTests = () => api.get("/tests");

export const getTest = (id) => api.get(`/tests/${id}`);

export const runTest = (id) =>
  api.post(`/tests/${id}/run`);

export const deleteTest = (id) =>
  api.delete(`/tests/${id}`);

export default api;
