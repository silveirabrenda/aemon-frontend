import axios from "axios";

const axiosClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost/api/v1",
});

axiosClient.interceptors.request.use((config) => {
    config.headers.Accept = "application/json";
    const token = localStorage.getItem("aemon_access_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export default axiosClient;