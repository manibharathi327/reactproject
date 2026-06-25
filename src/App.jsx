import React, { useState } from "react";
import LoginPage from "./components/LoginPage";
import PaymentPage from "./components/PaymentPage";
import HomePage from "./components/HomePage";

export default function App() {
  // stage: "login" -> "payment" -> "home"
  const [stage, setStage] = useState("login");

  return (
    <>
      {stage === "login" && <LoginPage onLogin={() => setStage("payment")} />}

      {stage === "payment" && (
        <PaymentPage
          onComplete={() => setStage("home")}
          onBack={() => setStage("login")}
        />
      )}

      {stage === "home" && <HomePage onLogout={() => setStage("login")} />}
    </>
  );
}
