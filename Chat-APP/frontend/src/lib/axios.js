
import axios from "axios";

const BASE_URL = "http://localhost:5001/api";

export const axiosInstance = axios.create({
    baseURL: BASE_URL,
    withCredentials: true, // Ensures cookies (session-based auth) are sent
});

// Automatically attach token to requests
axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

// Handle token expiration globally
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            console.log("Unauthorized! Logging out...");
            localStorage.removeItem("token"); // Remove expired token
            window.location.href = "/login"; // Redirect to login page
        }
        return Promise.reject(error);
    }
);
