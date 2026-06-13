import axios from "axios";

// This instance is specifically configured to talk to your Laravel backend
const adminApi = axios.create({
  baseURL: "http://192.168.0.120:8000/api",
  withCredentials: true, // Required to send cookies to the backend
  withXSRFToken: true, // Automatically attaches X-XSRF-TOKEN header
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export default adminApi;
