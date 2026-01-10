import axios from "axios";

/**
 * API base URL logic:
 * 1. Checks VITE_API_URL from .env
 * 2. If it exists, we ensure it ends with /api to match server.js routes
 * 3. Fallback to your Render link with the /api prefix for production
 */
const envURL = import.meta.env.VITE_API_URL;
const fallbackURL = "https://fit-track-1pd0.onrender.com/api";

const baseURL = envURL 
  ? (envURL.endsWith('/api') ? envURL : `${envURL}/api`) 
  : fallbackURL;

const instance = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  }
});

// Interceptor to attach JWT token to every request
instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handling Render "Spin-up" time or connection issues
    if (error.message === "Network Error" && !error.response) {
      console.error(
        "Network Error: The Render backend might be 'sleeping' (standard for Free Tier) or CORS is blocking the request."
      );
    }
    
    // Handling Token Expiration or Unauthorized access
    if (error.response?.status === 401) {
      console.warn("Unauthorized: Session expired or invalid token.");
      // Optional: Logic to log out user and redirect to login
      // localStorage.removeItem("token");
      // window.location.href = "/login";
    }

    // Handle 404s (Route not found on backend)
    if (error.response?.status === 404) {
      console.error(`API Route Not Found: ${error.config.url}`);
    }

    return Promise.reject(error);
  }
);

export default instance;