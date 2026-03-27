import axios from "axios";

// URL aus der .env oder Fallback auf Localhost
const BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api/auth";

export const api = axios.create({
  baseURL: BASE_URL,

  withCredentials: true,
});
