import axios from "axios";

const API = axios.create({
    baseURL: "https://todo-api-node-c97k.onrender.com/api", // Remplace par l'URL de ton backend en prod
});

// Intercepteur pour ajouter le token JWT à chaque requête
API.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default API;
