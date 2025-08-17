import axios from "axios";

const apiurl = import.meta.env.VITE_BASE_API_URL;
const API = axios.create({
  baseURL: apiurl + "/api",
});

API.interceptors.request.use((req) => {
  req.headers["Content-Type"] = "application/json";
  return req;
});

export const loginApi = (payload) => API.post("/auth/login", payload);
export const signupApi = (payload) => API.post("/auth/signup", payload);
