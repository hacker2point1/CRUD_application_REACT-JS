import axios from "axios";

export const baseURL = `http://localhost:4000/`;

const AxiosInstance = axios.create({
  baseURL,
});

AxiosInstance.interceptors.request.use(
  function (config) {
    const token = localStorage.getItem("token");
    console.log(token, "token");
    if (token) {
      config.headers = config.headers || {};
      config.headers["x-access-token"] = token;
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);
export default AxiosInstance;
