import axios from "axios";

const api = axios.create({
  baseURL: "http://10.226.239.88:5000"
});

export default api;
