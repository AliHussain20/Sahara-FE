

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const STORAGE_URL = `${BASE_URL}/storage/images`;
export const API_URL = `${BASE_URL}/api`;

console.log('STORAGE_URL:', STORAGE_URL);

export default BASE_URL;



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