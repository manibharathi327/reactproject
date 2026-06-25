import React, { useState } from "react";

const inputStyle = {
  width: "100%",
  boxSizing: "border-box",
  background: "#333",
  border: "1px solid #555",
  borderRadius: 4,
  color: "#fff",
  fontSize: 15,
  padding: "15px 18px",
  marginBottom: 14,
  outline: "none",
};

const buttonStyle = {
  width: "100%",
  background: "#e50914",
  border: "none",
  borderRadius: 4,
  color: "#fff",
  fontSize: 16,
  fontWeight: 700,
  padding: "14px 0",
  marginTop: 8,
  cursor: "pointer",
};

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please enter an email and password.");
      return;
    }
    setError("");
    onLogin();
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        position: "relative",
        background:
          "linear-gradient(180deg, rgba(0,0,0,0.55), rgba(0,0,0,0.75)), radial-gradient(circle at 50% 0%, #3a0a0a 0%, #120000 60%, #000000 100%)",
        color: "#fff",
        fontFamily: "'Helvetica Neue', Helvetica, Arial, system-ui, sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ padding: "24px 48px", display: "flex", alignItems: "center" }}>
        <span style={{ color: "#e50914", fontWeight: 800, fontSize: 32, letterSpacing: "1px" }}>
          STREAMIX
        </span>
      </div>

      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
        <form
          onSubmit={handleSubmit}
          style={{
            background: "rgba(0,0,0,0.75)",
            padding: "60px 68px",
            borderRadius: 4,
            width: "100%",
            maxWidth: 450,
            boxSizing: "border-box",
          }}
        >
          <h1 style={{ fontSize: 32, fontWeight: 700, margin: "0 0 28px" }}>Sign in</h1>

          {error && (
            <div
              style={{
                background: "#e87c03",
                color: "#000",
                fontSize: 14,
                padding: "10px 14px",
                borderRadius: 4,
                marginBottom: 16,
              }}
            >
              {error}
            </div>
          )}

          <input
            type="email"
            placeholder="Email or phone number"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />

          <button type="submit" style={buttonStyle}>
            Sign in
          </button>

          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, fontSize: 13, color: "#b3b3b3" }}>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" defaultChecked /> Remember me
            </label>
            <a href="#" style={{ color: "#b3b3b3", textDecoration: "none" }}>
              Need help?
            </a>
          </div>

          <p style={{ marginTop: 28, color: "#737373", fontSize: 15 }}>
            New here?{" "}
            <a href="#" style={{ color: "#fff", textDecoration: "none" }}>
              Sign up now
            </a>
            .
          </p>
        </form>
      </div>
    </div>
  );
}
