import axios from "axios";

const axiosClient = axios.create({
    baseURL: "https://api.github.com",
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
    },
});

export default axiosClient;
