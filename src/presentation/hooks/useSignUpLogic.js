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
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);

  const validateName = () => {
    if (name.length > 0 && name.length < 3)
      setNameError("Name must be at least 3 characters");
    else setNameError("");
  };

  const validateEmail = () => {
    const emailRegex = /\S+@\S+\.\S+/;
    if (email.length > 0 && !emailRegex.test(email))
      setEmailError("Please enter a valid email address");
    else setEmailError("");
  };

  const validatePassword = () => {
    if (password.length > 0 && password.length < 6)
      setPasswordError("Password must be at least 6 characters");
    else setPasswordError("");
  };

  const validateConfirmPassword = () => {
    if (confirmPassword.length > 0 && confirmPassword !== password)
      setConfirmPasswordError("Passwords do not match");
    else setConfirmPasswordError("");
  };

  const togglePasswordVisibility = () =>
    setIsPasswordVisible(!isPasswordVisible);
  const toggleConfirmPasswordVisibility = () =>
    setIsConfirmPasswordVisible(!isConfirmPasswordVisible);

  const handleSignUp = () => {
    validateName();
    validateEmail();
    validatePassword();
    validateConfirmPassword();

    if (
      name.length >= 3 &&
      /\S+@\S+\.\S+/.test(email) &&
      password.length >= 6 &&
      password === confirmPassword
    ) {
      Alert.alert("Success", "Account created!", [
        { text: "OK", onPress: () => navigation.navigate("Login") },
      ]);
    } else {
      Alert.alert("Error", "Please fix the errors before submitting.");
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
