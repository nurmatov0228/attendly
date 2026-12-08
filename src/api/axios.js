import axios from "axios";
import { getToken, clearAuth } from "../utils/authStorage";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
    headers: { "Content-Type": "application/json" },
});

// Har bir so'rovga tokenni qo'shish
api.interceptors.request.use((config) => {
    const token = getToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Token eskirsa (401) login sahifasiga qaytarish
api.interceptors.response.use(
    (response) => response,
    (error) => {
        const isLoginRequest = error.config?.url?.includes("/auth/login");

        if (error.response?.status === 401 && !isLoginRequest) {
            clearAuth();
            window.location.href = "/login";
        }

        return Promise.reject(error);
    },
);

export default api;
