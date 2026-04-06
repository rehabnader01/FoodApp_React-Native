import React from "react";
import {
    ActivityIndicator,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useLoginLogic } from "../../hooks/useLoginLogic";
import { commonStyles } from "../../styles/CommonStyles";
import { loginStyles } from "./LoginStyles";

const LoginScreen = ({ navigation }) => {
    const { email, setEmail, password, setPassword, handleLogin, loading } =
        useLoginLogic(navigation);

    return (
        <View style={commonStyles.container}>
            <Text style={loginStyles.title}>Welcome Back</Text>

            <TextInput
                style={commonStyles.input}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />
            <TextInput
                style={commonStyles.input}
                placeholder="Password"
                value={password}
                secureTextEntry
                onChangeText={setPassword}
            />

            <TouchableOpacity
                style={commonStyles.button}
                onPress={handleLogin}
                disabled={loading}
            >
                {loading ? (
                    <ActivityIndicator color="#fff" />
                ) : (
                    <Text style={commonStyles.buttonText}>Login</Text>
                )}
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => navigation.navigate("SignUp")}
                style={loginStyles.signUpLink}
            >
                <Text style={loginStyles.signUpText}>
                    Don&apos;t have an account?{" "}
                    <Text style={{ fontWeight: "bold" }}>Sign Up</Text>
                </Text>
            </TouchableOpacity>
        </View>
    );
};

export default LoginScreen;