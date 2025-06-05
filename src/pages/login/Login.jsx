import React, { useState } from "react";
import "./Login.scss";
import newRequest from "../../utils/newRequest.js";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const navigate = useNavigate();

  // Regex patterns
  const usernameRegex = /^[a-zA-Z0-9_]{3,16}$/;
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

  const validate = () => {
    const errors = {};
    if (!usernameRegex.test(username)) {
      errors.username = "Username must be 3-16 characters, letters, numbers, or underscores.";
    }
    if (!passwordRegex.test(password)) {
      errors.password = "Password must be at least 6 characters and contain a number.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      const res = await newRequest.post("/auth/login", { username, password });
      localStorage.setItem("currentUser", JSON.stringify(res.data));
      navigate("/");
    } catch (err) {
      // Extract error message safely
      let msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        "Login failed. Please try again.";
      setError(msg);
    }
    setIsSubmitting(false);
  };

  const isFormValid =
    username.trim() !== "" &&
    password.trim() !== "" &&
    usernameRegex.test(username) &&
    passwordRegex.test(password);

  return (
    <div className="login">
      <form onSubmit={handleSubmit} autoComplete="off">
        <h1>Sign in</h1>
        <label htmlFor="username">Username</label>
        <input
          id="username"
          name="username"
          type="text"
          placeholder="e.g. johndoe (3-16 letters, numbers, _ )"
          aria-label="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          autoFocus
        />
        {fieldErrors.username && (
          <div className="error" role="alert" style={{ color: "red" }}>
            {fieldErrors.username}
          </div>
        )}

        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          placeholder="At least 6 characters, 1 number"
          aria-label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {fieldErrors.password && (
          <div className="error" role="alert" style={{ color: "red" }}>
            {fieldErrors.password}
          </div>
        )}

        {isFormValid && (
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        )}

        {error && (
          <div className="error" role="alert" style={{ color: "red", marginTop: "10px" }}>
            {error}
          </div>
        )}
      </form>
    </div>
  );
}

export default Login;
