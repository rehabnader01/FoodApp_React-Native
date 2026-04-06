import { useEffect, useState } from "react";
import { fetchGithubUser } from "../../data/api/userServices";

export const useGitHubUser = (userId) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchUser = async () => {
        try {
            setLoading(true);
            const data = await fetchGithubUser(userId);
            setUser(data);
        } catch (err) {
            setError("User data could not be retrieved");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUser();
    }, [userId]);

    return { user, loading, error, refetch: fetchUser };
};