import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api",
});
delete API.defaults.headers.common["Authorization"];

let isRedirectingToLogin = false;

// Request interceptor: Attach JWT token to protected endpoints
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    // Don't attach token to login/register endpoints
    if (token && !config.url.includes('/login') && !config.url.includes('/register')) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

API.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const currentPath = window.location.pathname;

    if ((status === 401 || status === 403) && currentPath !== "/login" && !isRedirectingToLogin) {
      isRedirectingToLogin = true;
      localStorage.removeItem("token");
      window.location.replace("/login?expired=1");
    }

    return Promise.reject(error);
  }
);

export default API;
