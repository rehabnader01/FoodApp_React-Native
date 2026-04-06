import { useState } from "react";
import { Alert } from "react-native";
import { fetchGithubUser } from "../../data/api/userServices";

export const useLoginLogic = (navigation) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert("Error", "Please enter both email and password");
            return;
        }

        setLoading(true);
        try {
            const data = await fetchGithubUser(1);
            console.log("User Data Fetched:", data.login);
            Alert.alert("Success", `Welcome ${data.login}! Login Successful.`, [
                { text: "OK", onPress: () => navigation.navigate("Home") },
            ]);
        } catch (error) {
            Alert.alert("Login Failed", "Check your connection.");
            console.error("API Error:", error);
        } finally {
            setLoading(false);
        }
    };

    return { email, setEmail, password, setPassword, handleLogin, loading };
};