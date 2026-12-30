import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  ShieldCheck
} from "lucide-react";

import "./ForgotPassword.css";

const ForgotPassword = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    newPassword: "",
    confirmPassword: ""
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setError("");
    setMessage("");
  };

  // Reset password
  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (loading) return;

    const email = formData.email.trim().toLowerCase();

    if (!email || !formData.newPassword || !formData.confirmPassword) {
      setError("Please fill all fields.");
      return;
    }

    if (formData.newPassword.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const users = JSON.parse(
        localStorage.getItem("users") || "[]"
      );

      if (!Array.isArray(users)) {
        setError("Invalid account data.");
        setLoading(false);
        return;
      }

      const userIndex = users.findIndex(
        (user) => user.email?.toLowerCase() === email
      );

      if (userIndex === -1) {
        setError("No account found with this email.");
        setLoading(false);
        return;
      }

      if (users[userIndex].password === formData.newPassword) {
        setError("New password must be different from old password.");
        setLoading(false);
        return;
      }

      const updatedUsers = users.map((user, index) =>
        index === userIndex
          ? {
              ...user,
              password: formData.newPassword
            }
          : user
      );

      localStorage.setItem(
        "users",
        JSON.stringify(updatedUsers)
      );

      // Clear session if the same account is logged in
      let loggedInUser = null;

      try {
        loggedInUser = JSON.parse(
          localStorage.getItem("user") || "null"
        );
      } catch {
        loggedInUser = null;
      }

      if (loggedInUser?.email?.toLowerCase() === email) {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        localStorage.removeItem("currentUser");

        window.dispatchEvent(new Event("userUpdated"));
      }

      setMessage("Password reset successfully!");

      setFormData({
        email: "",
        newPassword: "",
        confirmPassword: ""
      });

      setTimeout(() => {
        navigate("/login", {
          replace: true,
          state: {
            message: "Password reset successfully! Please login with your new password."
          }
        });
      }, 1200);

    } catch (error) {
      setError("Unable to reset password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-password-page">

      <div className="forgot-password-card">

        <Link to="/login" className="forgot-back-link">
          <ArrowLeft size={18} />
          Back to Login
        </Link>

        <div className="forgot-password-icon">
          <ShieldCheck size={32} />
        </div>

        <h2>Forgot Password?</h2>

        <p className="forgot-subtitle">
          Don't worry! Enter your registered email
          and create a new password.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="forgot-input-group">
            <label>Email Address</label>

            <div className="forgot-input">
              <Mail size={19} />

              <input
                type="email"
                name="email"
                placeholder="Enter registered email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="forgot-input-group">
            <label>New Password</label>

            <div className="forgot-input">
              <Lock size={19} />

              <input
                type={showPassword ? "text" : "password"}
                name="newPassword"
                placeholder="Enter new password"
                value={formData.newPassword}
                onChange={handleChange}
                minLength={6}
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>
          </div>

          <div className="forgot-input-group">
            <label>Confirm New Password</label>

            <div className="forgot-input">
              <Lock size={19} />

              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm new password"
                value={formData.confirmPassword}
                onChange={handleChange}
                minLength={6}
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
              >
                {showConfirmPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="forgot-error" role="alert">
              {error}
            </p>
          )}

          {message && (
            <p className="forgot-success" role="status">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="forgot-submit-btn"
            disabled={loading}
          >
            {loading ? "Resetting Password..." : "Reset Password"}
          </button>

        </form>

        <div className="forgot-login-link">
          Remember your password?
          <Link to="/login"> Login</Link>
        </div>

      </div>

    </div>
  );
};

export default ForgotPassword;