import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 3000, // Cumple RNF de respuesta < 3 segundos
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adjuntar el token JWT en cada solicitud autenticada
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('aurora_jwt_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const apiHabilitada = import.meta.env.VITE_USE_API === 'true';

export default api;