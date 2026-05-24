const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const fetchClient = async (url, options = {}) => {
    const token = localStorage.getItem("token");

    const res = await fetch(BASE_URL + url, {
        headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
        },
        ...options,
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Error");
    }

    return data;
};