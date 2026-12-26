import axios from "axios";
import store from "../features/store/store";
import { LoginUser } from "../features/users/userSlice";

// For requests that need a login: adds the token, and logs out if it is refused.
const api = axios.create({ baseURL: process.env.REACT_APP_API_KEY });

api.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${store.getState().login.userLogin?.token}`;
  return config;
});

api.interceptors.response.use(undefined, (error) => {
  if (error.response?.status === 401) {
    localStorage.removeItem("User");
    store.dispatch(LoginUser(null));
  }
  return Promise.reject(error);
});

export const errorMessage = (error) =>
  error.response?.data?.error || "Could not reach the server. Check your connection and try again.";

export default api;
