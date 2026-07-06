import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1";

const api = axios.create({ baseURL: API_URL });

// Adjunta el token JWT (guardado en memoria/localStorage) a cada petición.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("jalej_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Si el token expira o es inválido, limpia la sesión.
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 || err.response?.status === 403) {
      localStorage.removeItem("jalej_token");
      localStorage.removeItem("jalej_usuario");
    }
    return Promise.reject(err);
  }
);

export default api;
