import axiosClient from "./axiosClient";

export const fetchGithubUser = async (id) => {
    try {
        const response = await axiosClient.get(`/users/${id}`);

        return response.data;
    } catch (error) {
        throw error;
    }
};