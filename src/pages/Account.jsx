import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  ShoppingBag,
  Heart,
  Package,
  Edit,
  Save,
  X,
  LogOut,
  Lock,
  KeyRound
} from "lucide-react";

import "./Account.css";

const getLocalData = (key, fallback) => {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "null");

    return data ?? fallback;
  } catch (error) {
    return fallback;
  }
};

const Account = () => {
  const navigate = useNavigate();

  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");

  const [user, setUser] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: ""
  });

  const [originalUser, setOriginalUser] = useState(null);

  const [stats, setStats] = useState({
    orders: 0,
    wishlist: 0,
    cart: 0
  });

  // Load user information
  useEffect(() => {
    const savedUser = getLocalData("user", null);
    const token = localStorage.getItem("token");

    if (!savedUser || !token) {
      navigate("/login", { replace: true });
      return;
    }

    const userData = {
      fullName: savedUser.fullName || savedUser.name || "",
      email: savedUser.email || "",
      phone: savedUser.phone || "",
      address: savedUser.address || ""
    };

    setUser(userData);
    setOriginalUser(userData);

    // Load statistics
    const orders = getLocalData("orders", []);
    const wishlist = getLocalData("wishlist", []);
    const cart = getLocalData("cart", []);

    setStats({
      orders: Array.isArray(orders) ? orders.length : 0,
      wishlist: Array.isArray(wishlist) ? wishlist.length : 0,
      cart: Array.isArray(cart) ? cart.length : 0
    });
  }, [navigate]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setUser((prev) => ({
      ...prev,
      [name]: value
    }));

    setError("");
  };

  // Save profile
  const handleSave = () => {
    setError("");

    const fullName = user.fullName.trim();
    const normalizedEmail = user.email.trim().toLowerCase();
    const phone = user.phone.trim();
    const address = user.address.trim();

    if (!fullName || !normalizedEmail) {
      setError("Name and Email are required.");
      return;
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(normalizedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Validate phone
    if (phone && !/^[0-9]{10}$/.test(phone)) {
      setError("Phone number must contain exactly 10 digits.");
      return;
    }

    const savedUser = getLocalData("user", null);
    const users = getLocalData("users", []);

    if (!savedUser || !Array.isArray(users)) {
      setError("Unable to update profile. Please login again.");
      return;
    }

    // Check duplicate email
    const existingUser = users.find(
      (item) =>
        item.email?.toLowerCase() === normalizedEmail &&
        String(item.id) !== String(savedUser.id)
    );

    if (existingUser) {
      setError("This email is already registered.");
      return;
    }

    const updatedUser = {
      ...savedUser,
      fullName,
      name: fullName,
      email: normalizedEmail,
      phone,
      address
    };

    // Update logged-in user
    localStorage.setItem(
      "user",
      JSON.stringify(updatedUser)
    );

    // Update registered users
    const updatedUsers = users.map((item) => {
      if (String(item.id) === String(savedUser.id)) {
        return {
          ...item,
          ...updatedUser
        };
      }

      return item;
    });

    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );

    const updatedProfile = {
      fullName,
      email: normalizedEmail,
      phone,
      address
    };

    setUser(updatedProfile);
    setOriginalUser(updatedProfile);
    setEditing(false);

    // Update Navbar
    window.dispatchEvent(new Event("userUpdated"));

    alert("Profile updated successfully!");
  };

  // Cancel editing
  const handleCancel = () => {
    if (originalUser) {
      setUser(originalUser);
    }

    setEditing(false);
    setError("");
  };

  // Logout
  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmLogout) return;

    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("currentUser");

    window.dispatchEvent(new Event("userUpdated"));

    navigate("/", { replace: true });
  };

  return (
    <div className="account-page">
      <div className="account-container">

        {/* Account Heading */}
        <div className="account-heading">
          <div>
            <h1>My Account</h1>
            <p>
              Manage your personal information and activities.
            </p>
          </div>

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

        <div className="account-grid">

          {/* Profile Card */}
          <div className="account-profile-card">

            <div className="profile-avatar">
              <UserRound size={45} />
            </div>

            <h2>{user.fullName || "Your Name"}</h2>

            <p>{user.email || "Your Email"}</p>

            <div className="profile-divider"></div>

            <div className="profile-info">

              <div>
                <Phone size={18} />
                <span>
                  {user.phone || "Phone not added"}
                </span>
              </div>

              <div>
                <MapPin size={18} />
                <span>
                  {user.address || "Address not added"}
                </span>
              </div>

            </div>

            {/* Change Password */}
            <div className="profile-divider"></div>

            <Link
              to="/change-password"
              className="change-password-link"
            >
              <Lock size={18} />
              <span>Change Password</span>
              <KeyRound size={16} />
            </Link>

          </div>

          {/* Main Account Section */}
          <div className="account-main">

            {/* Statistics */}
            <div className="account-stats">

              <Link
                to="/orders"
                className="account-stat-card"
              >
                <div className="stat-icon orders-icon">
                  <Package size={25} />
                </div>

                <h3>{stats.orders}</h3>
                <p>Total Orders</p>
              </Link>

              <Link
                to="/wishlist"
                className="account-stat-card"
              >
                <div className="stat-icon wishlist-icon">
                  <Heart size={25} />
                </div>

                <h3>{stats.wishlist}</h3>
                <p>Wishlist Items</p>
              </Link>

              <Link
                to="/cart"
                className="account-stat-card"
              >
                <div className="stat-icon cart-icon">
                  <ShoppingBag size={25} />
                </div>

                <h3>{stats.cart}</h3>
                <p>Cart Items</p>
              </Link>

            </div>

            {/* Personal Information */}
            <div className="account-details-card">

              <div className="account-card-heading">

                <div>
                  <h2>Personal Information</h2>
                  <p>
                    Update your personal details.
                  </p>
                </div>

                {!editing && (
                  <button
                    className="edit-profile-btn"
                    onClick={() => setEditing(true)}
                  >
                    <Edit size={17} />
                    Edit Profile
                  </button>
                )}

              </div>

              <div className="account-form">

                {/* Full Name */}
                <div className="account-input-group">

                  <label>Full Name</label>

                  <div className="account-input">

                    <UserRound size={18} />

                    <input
                      type="text"
                      name="fullName"
                      value={user.fullName}
                      onChange={handleChange}
                      disabled={!editing}
                      placeholder="Enter your name"
                    />

                  </div>

                </div>

                {/* Email */}
                <div className="account-input-group">

                  <label>Email Address</label>

                  <div className="account-input">

                    <Mail size={18} />

                    <input
                      type="email"
                      name="email"
                      value={user.email}
                      onChange={handleChange}
                      disabled={!editing}
                      placeholder="Enter your email"
                    />

                  </div>

                </div>

                {/* Phone */}
                <div className="account-input-group">

                  <label>Phone Number</label>

                  <div className="account-input">

                    <Phone size={18} />

                    <input
                      type="tel"
                      name="phone"
                      value={user.phone}
                      onChange={handleChange}
                      disabled={!editing}
                      placeholder="Enter your phone"
                      maxLength={10}
                    />

                  </div>

                </div>

                {/* Address */}
                <div className="account-input-group">

                  <label>Address</label>

                  <div className="account-input">

                    <MapPin size={18} />

                    <input
                      type="text"
                      name="address"
                      value={user.address}
                      onChange={handleChange}
                      disabled={!editing}
                      placeholder="Enter your address"
                    />

                  </div>

                </div>

              </div>

              {error && (
                <p className="auth-error">{error}</p>
              )}

              {/* Edit Actions */}
              {editing && (

                <div className="account-actions">

                  <button
                    className="cancel-edit-btn"
                    onClick={handleCancel}
                    type="button"
                  >
                    <X size={17} />
                    Cancel
                  </button>

                  <button
                    className="save-profile-btn"
                    onClick={handleSave}
                    type="button"
                  >
                    <Save size={17} />
                    Save Changes
                  </button>

                </div>

              )}

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Account;
