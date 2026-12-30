import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import {
  UserRound,
  Lock,
  Eye,
  EyeOff,
  ShoppingBag
} from "lucide-react";

import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  const resetMessage = location.state?.message || "";

  // Redirect if already logged in
  useEffect(() => {
    const user = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (user && token) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setError("");
  };

  // Login user
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const email = formData.email.trim().toLowerCase();
    const password = formData.password;

    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    let users = [];

    try {
      users = JSON.parse(
        localStorage.getItem("users") || "[]"
      );

      if (!Array.isArray(users)) {
        setError("Unable to read account data.");
        return;
      }

    } catch {
      setError("Unable to read account data.");
      return;
    }

    const foundUser = users.find(
      (user) =>
        user.email?.toLowerCase() === email &&
        user.password === password
    );

    if (!foundUser) {
      setError("Invalid email or password.");
      return;
    }

    try {
      const { password, ...userData } = foundUser;

      // Save logged-in user
      localStorage.setItem(
        "user",
        JSON.stringify(userData)
      );

      // Frontend demo session token
      localStorage.setItem(
        "token",
        "buynow-session-" + Date.now()
      );

      // Update Navbar
      window.dispatchEvent(new Event("userUpdated"));

      alert("Login successful!");

      const redirectPath =
        location.state?.from?.pathname || "/";

      navigate(redirectPath, { replace: true });

    } catch {
      setError("Unable to login. Please try again.");
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-container login-container">

        <div className="auth-left">

          <div className="auth-brand">
            <ShoppingBag size={30} />
            <h2>BuyNow<span>.</span></h2>
          </div>

          <h1>Welcome Back!</h1>

          <p>
            Login to your account and continue shopping
            for your favourite products.
          </p>

          <div className="auth-decoration">
            <ShoppingBag size={110} />
          </div>

          <h3>Your Shopping Journey Starts Here.</h3>

        </div>

        <div className="auth-right">

          <div className="auth-form-header">
            <h2>Login Account</h2>
            <p>Enter your details to access your account.</p>
          </div>

          {resetMessage && (
            <p className="auth-success">
              {resetMessage}
            </p>
          )}

          <form onSubmit={handleSubmit}>

            <div className="auth-input-group">

              <label>Email Address</label>

              <div className="auth-input">

                <UserRound size={19} />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />

              </div>

            </div>

            <div className="auth-input-group">

              <label>Password</label>

              <div className="auth-input">

                <Lock size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>

              </div>

            </div>

            <div className="forgot-link-wrapper">
              <Link to="/forgot-password">
                Forgot Password?
              </Link>
            </div>

            {error && (
              <p className="auth-error">{error}</p>
            )}

            <button
              type="submit"
              className="auth-submit-btn"
            >
              Login
            </button>

          </form>

          <div className="auth-switch">
            Don't have an account?
            <Link to="/register"> Create Account</Link>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Login;
