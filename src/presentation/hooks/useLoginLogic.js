import { useState } from "react";
import { Alert } from "react-native";
import { fetchGithubUser } from "../../data/api/userServices";


export const useLoginLogic = (navigation) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        if (email.trim() === "" || password.trim() === "") {
            Alert.alert("Error", "Please enter both email and password");
            return;
        }

        setLoading(true);
        try {
            const userData = await fetchGithubUser(1);
            console.log("API connected, user:", userData.login);

            Alert.alert("Success", `Welcome ${email.split("@")[0]}!`, [
                { text: "OK", onPress: () => navigation.push("Home") },
            ]);
        } catch (error) {
            Alert.alert("Login Failed", "Could not connect. Check your internet.");
            console.error("Axios error:", error);
        } finally {
            setLoading(false);
        }
    };

    return { email, setEmail, password, setPassword, handleLogin, loading };
};