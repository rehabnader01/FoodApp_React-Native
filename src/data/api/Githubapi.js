import axiosClient from "./axiosClient";

export const fetchGithubUser = async (id) => {
    const response = await axiosClient.get(`/users/${id}`);
    return response.data;
}; 