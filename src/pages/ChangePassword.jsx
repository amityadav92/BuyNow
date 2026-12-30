import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  ShieldCheck
} from "lucide-react";

import "./ChangePassword.css";

const ChangePassword = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setError("");
    setMessage("");
  };

  // Update password
  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (loading) return;

    let activeUser = null;
    let users = [];

    try {
      activeUser = JSON.parse(
        localStorage.getItem("user") || "null"
      );

      users = JSON.parse(
        localStorage.getItem("users") || "[]"
      );
    } catch {
      setError("Unable to access account data.");
      return;
    }

    // Check login session
    if (!activeUser || !localStorage.getItem("token")) {
      navigate("/login", { replace: true });
      return;
    }

    if (!Array.isArray(users)) {
      setError("Unable to access account data.");
      return;
    }

    // Validate fields
    if (
      !formData.currentPassword ||
      !formData.newPassword ||
      !formData.confirmPassword
    ) {
      setError("Please fill all fields.");
      return;
    }

    // Find account
    const existingUser = users.find(
      (user) => user.id === activeUser.id
    );

    if (!existingUser) {
      setError("User account not found.");
      return;
    }

    // Verify current password
    if (existingUser.password !== formData.currentPassword) {
      setError("Current password is incorrect.");
      return;
    }

    // Validate new password
    if (formData.newPassword.length < 6) {
      setError("New password must contain at least 6 characters.");
      return;
    }

    // Confirm password
    if (formData.newPassword !== formData.confirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }

    // Prevent same password
    if (formData.currentPassword === formData.newPassword) {
      setError("New password must be different from current password.");
      return;
    }

    setLoading(true);

    try {
      const updatedUsers = users.map((user) =>
        user.id === activeUser.id
          ? {
              ...user,
              password: formData.newPassword
            }
          : user
      );

      // Save updated account data
      localStorage.setItem(
        "users",
        JSON.stringify(updatedUsers)
      );

      setMessage("Password changed successfully!");

      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
      });

      // Keep the current session active
    } catch {
      setError("Unable to update password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="change-password-page">

      <div className="change-password-card">

        <Link to="/account" className="back-account">
          <ArrowLeft size={18} />
          Back to Account
        </Link>

        <div className="password-icon">
          <ShieldCheck size={32} />
        </div>

        <h2>Change Password</h2>

        <p className="password-subtitle">
          Keep your account secure with a strong password.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="password-field">
            <label>Current Password</label>

            <div className="password-input">
              <Lock size={18} />

              <input
                type={showCurrentPassword ? "text" : "password"}
                name="currentPassword"
                placeholder="Enter current password"
                value={formData.currentPassword}
                onChange={handleChange}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                onClick={() =>
                  setShowCurrentPassword(!showCurrentPassword)
                }
                aria-label="Toggle current password visibility"
              >
                {showCurrentPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>

          <div className="password-field">
            <label>New Password</label>

            <div className="password-input">
              <Lock size={18} />

              <input
                type={showNewPassword ? "text" : "password"}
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
                onClick={() =>
                  setShowNewPassword(!showNewPassword)
                }
                aria-label="Toggle new password visibility"
              >
                {showNewPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>

          <div className="password-field">
            <label>Confirm New Password</label>

            <div className="password-input">
              <Lock size={18} />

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
                aria-label="Toggle confirm password visibility"
              >
                {showConfirmPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="password-error" role="alert">
              {error}
            </p>
          )}

          {message && (
            <p className="password-success" role="status">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="change-password-btn"
            disabled={loading}
          >
            {loading ? "Updating..." : "Update Password"}
          </button>

        </form>

      </div>

    </div>
  );
};

export default ChangePassword;