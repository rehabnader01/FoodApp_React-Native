import { Colors } from "@/src/core/theme/colors";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSignUpLogic } from "../../hooks/useSignUpLogic";
import { commonStyles } from "../../styles/CommonStyles";
import { signUpStyles as styles } from "./SignUpStyles";

const SignUpScreen = () => {
  const navigation = useNavigation();
  const {
    name,
    setName,
    nameError,
    validateName,
    email,
    setEmail,
    emailError,
    validateEmail,
    password,
    setPassword,
    passwordError,
    validatePassword,
    confirmPassword,
    setConfirmPassword,
    confirmPasswordError,
    validateConfirmPassword,
    isPasswordVisible,
    togglePasswordVisibility,
    isConfirmPasswordVisible,
    toggleConfirmPasswordVisibility,
    handleSignUp,
  } = useSignUpLogic(navigation);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={commonStyles.container}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ justifyContent: "center", flexGrow: 1 }}
      >
        <Text style={styles.title}>Create Account</Text>

        <TextInput
          style={[
            commonStyles.input,
            nameError ? commonStyles.inputError : null,
          ]}
          placeholder="Full Name"
          value={name}
          onChangeText={setName}
          onBlur={validateName}
        />
        {nameError ? (
          <Text style={commonStyles.errorText}>{nameError}</Text>
        ) : null}

        <TextInput
          style={[
            commonStyles.input,
            emailError ? commonStyles.inputError : null,
          ]}
          placeholder="Email Address"
          value={email}
          onChangeText={setEmail}
          onBlur={validateEmail}
          keyboardType="email-address"
        />
        {emailError ? (
          <Text style={commonStyles.errorText}>{emailError}</Text>
        ) : null}

        <View
          style={[
            styles.passwordContainer,
            passwordError ? commonStyles.inputError : null,
          ]}
        >
          <TextInput
            style={[
              commonStyles.input,
              { flex: 1, marginBottom: 0, borderWidth: 0 },
            ]}
            placeholder="Password"
            secureTextEntry={!isPasswordVisible}
            value={password}
            onChangeText={setPassword}
            onBlur={validatePassword}
          />
          <TouchableOpacity onPress={togglePasswordVisibility}>
            <Ionicons
              name={isPasswordVisible ? "eye-off" : "eye"}
              size={22}
              color="#888"
            />
          </TouchableOpacity>
        </View>
        {passwordError ? (
          <Text style={commonStyles.errorText}>{passwordError}</Text>
        ) : null}

        <View
          style={[
            styles.passwordContainer,
            confirmPasswordError ? commonStyles.inputError : null,
          ]}
        >
          <TextInput
            style={[
              commonStyles.input,
              { flex: 1, marginBottom: 0, borderWidth: 0 },
            ]}
            placeholder="Confirm Password"
            secureTextEntry={!isConfirmPasswordVisible}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            onBlur={validateConfirmPassword}
          />
          <TouchableOpacity onPress={toggleConfirmPasswordVisibility}>
            <Ionicons
              name={isConfirmPasswordVisible ? "eye-off" : "eye"}
              size={22}
              color="#888"
            />
          </TouchableOpacity>
        </View>
        {confirmPasswordError ? (
          <Text style={commonStyles.errorText}>{confirmPasswordError}</Text>
        ) : null}

        <TouchableOpacity
          style={commonStyles.button}
          onPress={() => handleSignUp(navigation)}
        >
          <Text style={commonStyles.buttonText}>Sign Up</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Login")} style={[styles.loginLink, { marginTop: 20, alignItems: "center" }]}>
          <Text style={[styles.loginText,{ color: Colors.text, fontSize: 14 }]}>
            Already have an account?{" "}
            <Text style={[styles.loginBold,{ fontWeight: "bold",color: Colors.secondary }]}>Login</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default SignUpScreen;
