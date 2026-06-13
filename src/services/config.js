// Base URL for API calls (already includes /api)
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

// Root URL without /api for storage/files
const ROOT_URL = API_BASE.replace(/\/api\/?$/, "");

export const STORAGE_URL = `${ROOT_URL}/storage/images`;
export const API_URL = API_BASE;

console.log("STORAGE_URL:", STORAGE_URL);
console.log("API_URL:", API_URL);

export default API_BASE;

// export default defineConfig({
//   server: {
//     port: 5173,
//     allowedHosts: 'all',
//     // Add the proxy block here:
//     proxy: {
//       '/api': {
//         target: 'http://localhost:8000',
//         changeOrigin: true,
//       },
//       '/storage': {
//         target: 'http://localhost:8000',
//         changeOrigin: true,
//       }
//     }
//   }
// })

// const BASE_URL = import.meta.env.VITE_API_URL || '';

// export const STORAGE_URL = `${BASE_URL}/storage/images`;
// export const API_URL = `${BASE_URL}/api`;

// export default BASE_URL;
