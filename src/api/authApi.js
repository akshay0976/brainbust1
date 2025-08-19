import axiosClient from "./axiosClient";

/**
 * These functions assume you will implement corresponding backend routes.
 * Until then, use mock behaviors where needed.
 */
export const startAirtableLogin = () => {
    window.location.href = `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/auth/login`;
};

export const exchangeCodeForToken = async (code) => {
    // POST /auth/callback { code }
    const { data } = await axiosClient.post("/auth/callback", { code });
    return data; // { user, token }
};

export const getProfile = async () => {
    const { data } = await axiosClient.get("/auth/me");
    return data; // { user }
};
