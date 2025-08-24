import { tokenPayload } from "@/utils/constantFunction";
import axios from "axios";

const apiurl = import.meta.env.VITE_BASE_API_URL;
const token = localStorage?.getItem("token");
const payload = tokenPayload(token);
const user_id = payload?.sub;

const API = axios.create({
  baseURL: apiurl + "/api/",
});

API.interceptors.request.use((req) => {
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  req.headers["Content-Type"] = "application/json";

  return req;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export const getLoggedInUser = () =>
  API.post(`getusereditdetails`, { user_id });

//Customers api
export const addNewCustomerApi = (payload) =>
  API.post(`customers/add  `, payload);
export const newCustomerListApi = (payload) =>
  API.post(`customers/add`, payload);
export const getCustomerDetailApi = (editId) =>
  API.get(`customers/${editId}`);
export const updateCustomerApi = (payload, editId) =>
  API.put(`customers/${editId}`, payload);

export const getCustomerListApi = (searchTerm) =>
  API.get(`customers/all/list?search=${searchTerm}`);

//Order api
export const addNewOrderAPI = (payload) => API.post(`orders`, payload);
export const updateOrderAPI = (payload) =>
  API.put(`orders/${payload?.id}`, payload);
export const customersDropdownApi = (payload) => API.get(`customers`);
export const getOrderDetailByIdAPI = (payload) =>
  API.get(`orders/${payload?.id}`);
export const ordersListAPI = (searchTerm) => API.get(`orders?search=${""}`);
