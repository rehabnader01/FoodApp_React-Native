import { useState } from "react";
import { Alert } from "react-native";

export const useSignUpLogic = (navigation) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);

  const validateName = () => {
    if (name.length === 0) setNameError("Name is required");
    else if (name.length < 3) setNameError("Name must be at least 3 characters");
    else setNameError("");
  };

  const validateEmail = () => {
    const emailRegex = /\S+@\S+\.\S+/;
    if (email.trim().length === 0) setEmailError("Email is required");
    else if (!emailRegex.test(email)) setEmailError("Please enter a valid email address");
    else setEmailError("");
  };

  const validatePassword = () => {
    if (password.length === 0) setPasswordError("Password is required");
    else if (password.length < 6) setPasswordError("Password must be at least 6 characters");
    else setPasswordError("");
  };

  const validateConfirmPassword = () => {
    if (confirmPassword.length === 0) setConfirmPasswordError("Please confirm your password");
    else if (confirmPassword !== password) setConfirmPasswordError("Passwords do not match");
    else setConfirmPasswordError("");
  };

  const togglePasswordVisibility = () => setIsPasswordVisible(!isPasswordVisible);
  const toggleConfirmPasswordVisibility = () =>
    setIsConfirmPasswordVisible(!isConfirmPasswordVisible);

  const handleSignUp = () => {
    validateName();
    validateEmail();
    validatePassword();
    validateConfirmPassword();

    const isNameValid = name.trim().length >= 3;
    const isEmailValid = /\S+@\S+\.\S+/.test(email);
    const isPasswordValid = password.length >= 6;
    const isConfirmValid = password === confirmPassword && confirmPassword.length > 0;

    if (isNameValid && isEmailValid && isPasswordValid && isConfirmValid) {
      Alert.alert("Success", "Account created!", [
        { 
          text: "OK", 
          onPress: () => {
            console.log("Navigating to Login..."); 
            navigation.push("Login"); 
          } 
        },
      ]);
    } else {
      Alert.alert("Error", "Please fill all fields correctly before submitting.");
    }
  };

  return {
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
  };
};