import { StyleSheet } from "react-native";
import { Colors } from "../../../core/theme/colors";

export const loginStyles = StyleSheet.create({
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: Colors.primary,
        textAlign: "center",
        marginBottom: 30,
    },
    signUpLink: { marginTop: 20, alignItems: "center" },
    signUpText: { color: "#444", fontSize: 14 },
});