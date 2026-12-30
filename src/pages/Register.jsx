import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import {
  UserRound,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ShoppingBag
} from "lucide-react";

import "./Register.css";

const Register = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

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

  // Register user
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const fullName = formData.fullName.trim();
    const email = formData.email.trim().toLowerCase();
    const phone = formData.phone.trim();
    const password = formData.password;

    // Name validation
    if (fullName.length < 3) {
      setError("Name must contain at least 3 characters.");
      return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Phone validation
    if (!/^[0-9]{10}$/.test(phone)) {
      setError("Phone number must contain exactly 10 digits.");
      return;
    }

    // Password validation
    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    // Confirm password
    if (password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    let users = [];

    try {
      users = JSON.parse(
        localStorage.getItem("users") || "[]"
      );

      if (!Array.isArray(users)) {
        setError("Unable to access account data.");
        return;
      }

    } catch {
      setError("Unable to access account data.");
      return;
    }

    // Check duplicate email
    const existingUser = users.find(
      (user) => user.email?.toLowerCase() === email
    );

    if (existingUser) {
      setError("This email is already registered.");
      return;
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      fullName,
      name: fullName,
      email,
      phone,
      address: "",
      password
    };

    try {
      // Save registered users
      users.push(newUser);

      localStorage.setItem(
        "users",
        JSON.stringify(users)
      );

      // Remove password from logged-in user
      const { password, ...userData } = newUser;

      localStorage.setItem(
        "user",
        JSON.stringify(userData)
      );

      // Create demo session
      localStorage.setItem(
        "token",
        "buynow-session-" + Date.now()
      );

      // Update Navbar
      window.dispatchEvent(new Event("userUpdated"));

      alert("Registration successful! Welcome to BuyNow.");

      // Redirect user
      const redirectPath =
        location.state?.from?.pathname || "/";

      navigate(redirectPath, { replace: true });

    } catch {
      setError("Unable to create account. Please try again.");
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-container register-container">

        <div className="auth-left">

          <div className="auth-brand">
            <ShoppingBag size={30} />
            <h2>BuyNow<span>.</span></h2>
          </div>

          <h1>Create Account!</h1>

          <p>
            Join BuyNow and discover amazing products
            with a simple shopping experience.
          </p>

          <div className="auth-decoration">
            <ShoppingBag size={110} />
          </div>

          <h3>Shop Smart. Shop Better.</h3>

        </div>

        <div className="auth-right">

          <div className="auth-form-header">
            <h2>Create Account</h2>
            <p>Fill in your information to get started.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="auth-input-group">

              <label>Full Name</label>

              <div className="auth-input">

                <UserRound size={19} />

                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />

              </div>

            </div>

            <div className="auth-input-group">

              <label>Email Address</label>

              <div className="auth-input">

                <Mail size={19} />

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

              <label>Phone Number</label>

              <div className="auth-input">

                <Phone size={19} />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  pattern="[0-9]{10}"
                  maxLength={10}
                  autoComplete="tel"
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
                  placeholder="Create password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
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

            <div className="auth-input-group">

              <label>Confirm Password</label>

              <div className="auth-input">

                <Lock size={19} />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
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
              <p className="auth-error">{error}</p>
            )}

            <button
              type="submit"
              className="auth-submit-btn"
            >
              Create Account
            </button>

          </form>

          <div className="auth-switch">
            Already have an account?
            <Link to="/login"> Login</Link>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Register;
