import axios from "axios";

const backendUrl = import.meta.env.VITE_BACKEND_URL;

// Optional: Add interceptors for auth and error handling
const newRequest = axios.create({
  baseURL: backendUrl,
  withCredentials: true,
});

// Example: Attach token if available
newRequest.interceptors.request.use(
  (config) => {
    const user = localStorage.getItem("currentUser");
    if (user) {
      const token = JSON.parse(user)?.token;
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Example: Global error logging (optional)
newRequest.interceptors.response.use(
  (response) => response,
  (error) => {
    // You can add global error handling here if needed
    // console.error("API Error:", error);
    return Promise.reject(error);
  }
);

export default newRequest;