import axios from "axios";

export const api = axios.create({
    baseURL: `http://localhost:3001`,
    headers: {
        "Content-Type": "application/json"
    }
}); // Replace with your API base URL

api.get('/users', {
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`
  }
});
// 🛡️ Interceptador de requisição
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token'); // ou sessionStorage, dependendo do seu app
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 🚨 Interceptador de resposta
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      alert('Sessão expirada. Faça login novamente.');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
