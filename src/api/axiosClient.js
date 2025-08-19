import axios from "axios";

const axiosClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
    withCredentials: true
});

axiosClient.interceptors.response.use(
    (r) => r,
    (e) => {
        console.error("API error:", e?.response?.data || e.message);
        return Promise.reject(e);
    }
);

export default axiosClient;
