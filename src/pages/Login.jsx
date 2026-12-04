import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginWithPassword } from "../api/endpoints";
import { extractError } from "../utils/extractError";
import { useAuth } from "../context/AuthContext";
import "./Login.css";

export default function Login() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");
  const navigate  = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) { setError("Please enter your email and password."); return; }

    setLoading(true);
    setError("");
    try {
      const res = await loginWithPassword(email.trim(), password);
      const token = res.data?.data?.token;

      if (res.data?.success && token) {
        login(token);          // stores in localStorage AND updates AuthContext
        navigate("/billing");
      } else {
        setError("Login failed. Please try again.");
      }
    } catch (err) {
      setError(extractError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-logo">🌸</div>
        <h1>Advika Flowers</h1>
        <p className="login-subtitle">Admin Portal</p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoFocus
            autoComplete="username"
          />
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
          {error && <p className="error-msg">{error}</p>}
          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? "Signing in…" : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
