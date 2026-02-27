import React, { useState } from "react";
import LoginScreen from "../src/screens/LoginScreen";
import RegisterScreen from "../src/screens/RegisterScreen";

export default function App() {
  const [screen, setScreen] = useState<"login" | "register">("login");

  if (screen === "register") {
    return <RegisterScreen onGoLogin={() => setScreen("login")} />;
  }

  return <LoginScreen onGoRegister={() => setScreen("register")} />;
}