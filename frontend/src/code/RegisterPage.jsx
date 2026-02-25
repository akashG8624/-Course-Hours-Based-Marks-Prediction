import React, { useState } from "react";
import axios from "axios";
import "./Register.css";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

    const handleSubmit = async (e) => {
  e.preventDefault();

  if (password !== confirmPassword) {
    setError("Passwords do not match!");
    return;
  }

  try {
    const res = await axios.post("http://127.0.0.1:8000/ap/Regist/", {
  username,
  email,
  password,
  password2: confirmPassword,
});


    console.log("Register success:", res.data);
    setMessage("Registration successful! You can now login.");
    setError("");
    setUsername("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
  } catch (err) {
    console.error("Register error:", err);
    if (err.response?.data) {
      setError(JSON.stringify(err.response.data)); // show backend validation errors
    } else {
      setError("Registration failed. Please try again.");
    }
  }
};

  return (
    <div className="register-container">
      <div className="register-box">
        <h2 className="register-title">Create Account</h2>

        <form onSubmit={handleSubmit} className="register-form">
          <div className="input-group">
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
            />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>

          <div className="input-group">
            <label>Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm password"
            />
          </div>

          {error && <p className="error-text">{error}</p>}
          {message && <p className="success-text">{message}</p>}

          <button type="submit" className="register-btn">
            Register
          </button>
        </form>

        <p className="login-link" onClick={() => (window.location.href = "/login")}>
          Already have an account? Login
        </p>
      </div>
    </div>
  );
}
