import axios from "axios";

// 1. Define your computer's local Wi-Fi IP address here 
// Replace '192.168.1.5' with your actual computer IP from the terminal step
const CURRENT_NETWORK_IP = "192.168.1.5"; 

const API = axios.create({
  baseURL: "https://pricealert-backend.onrender.com/",
});

API.interceptors.request.use(
  async (config) => {
    let token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

API.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    // Fixed: Handle edge cases where error response might be undefined (network crashes)
    if (
      error.response &&
      error.response.status === 401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem("refresh_token");

        // 2. Updated to use the variable network IP for the refresh handshakes
        const response = await axios.post(
          `http://${CURRENT_NETWORK_IP}:8000/user/refresh/`,
          { refresh: refreshToken }
        );

        const newAccessToken = response.data.access;
        localStorage.setItem("access_token", newAccessToken);
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        return API(originalRequest);

      } catch (refreshError) {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        window.location.href = "/";
      }
    }

    return Promise.reject(error);
  }
);

export const logout = async () => {
  try {
    const refresh = localStorage.getItem("refresh_token");
    await API.post("user/logout/", { refresh });
  } catch (err) {
    // clear storage regardless
  } finally {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    window.location.href = "/";
  }
};

export default API;