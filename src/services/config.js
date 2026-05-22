

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const STORAGE_URL = `${BASE_URL}/storage/images`;
export const API_URL = `${BASE_URL}/api`;

console.log('STORAGE_URL:', STORAGE_URL);

export default BASE_URL;