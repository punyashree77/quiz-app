import axios from "axios";

// Automatically use whatever host the app was opened from (e.g. "localhost"
// on a laptop, or the PC's LAN IP like "192.168.1.42" when opened on a
// phone), so the same build works from any device on the network without
// manually editing this file.
const backendHost = window.location.hostname;
const backendPort = 5000;

const api = axios.create({
  baseURL: `http://${backendHost}:${backendPort}/api`,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
