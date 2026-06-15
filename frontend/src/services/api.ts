import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api/v1";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10 seconds timeout
});

// Request Interceptor: Attach authorization token automatically
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("fl_token");
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Global error handler
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Session expiration handling
    if (error.response && error.response.status === 401) {
      console.warn("Session expired. Redirecting to authorization gateway.");
      localStorage.removeItem("fl_token");
      localStorage.removeItem("fl_user");
      // Optional: window.location.href = "/login";
    }
    
    // Log network/gateway issues in a production monitoring friendly format
    const errorMessage = error.response?.data?.detail || error.message || "Unknown error";
    console.error(`[FraudLens API Error] ${error.config?.method?.toUpperCase()} ${error.config?.url}: ${errorMessage}`);
    
    return Promise.reject(error);
  }
);

export default apiClient;
