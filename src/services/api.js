import axios from "axios";

const api = axios.create({
  baseURL: "https://backened-rm.onrender.com",
  headers: {
    "Content-Type": "application/json"
  }
});

export default api;