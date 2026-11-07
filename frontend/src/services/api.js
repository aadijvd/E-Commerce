import axios from "axios";

const api = axios.create({
    // for local remove replace(/\/+$/, "")}/api`
    baseURL: `${import.meta.env.VITE_API_URL.replace(/\/+$/, "")}/api`
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if(token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// RESPONSE INTERCEPTOR (handle expired token)
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {

        if (error.response?.status === 401) {

            localStorage.removeItem("token");

            // Redirect user to login
            window.location.href = "/login";
        }

        return Promise.reject(error);
    }
);

export default api;