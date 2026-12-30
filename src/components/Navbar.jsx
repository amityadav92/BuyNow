import "./Navbar.css";
import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import {
  MapPin,
  Search,
  UserRound,
  Heart,
  ShoppingCart,
  Menu,
  X,
  Package,
  LogOut,
} from "lucide-react";

const Navbar = () => {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const updateUser = () => {
      try {
        const savedUser = localStorage.getItem("user");
        const token = localStorage.getItem("token");

        if (savedUser && token) {
          setUser(JSON.parse(savedUser));
        } else {
          setUser(null);
        }
      } catch (error) {
        setUser(null);
      }
    };

    updateUser();

    window.addEventListener("storage", updateUser);
    window.addEventListener("userUpdated", updateUser);

    return () => {
      window.removeEventListener("storage", updateUser);
      window.removeEventListener("userUpdated", updateUser);
    };
  }, [location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Search products
  const handleSearch = (e) => {
    e.preventDefault();

    const searchValue = search.trim();

    if (!searchValue) return;

    navigate(
      `/products?search=${encodeURIComponent(searchValue)}`
    );

    setSearch("");
    setMenuOpen(false);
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

    setUser(null);
    setMenuOpen(false);

    window.dispatchEvent(new Event("userUpdated"));

    navigate("/", { replace: true });
  };

  const userName =
    user?.fullName ||
    user?.name ||
    user?.username ||
    user?.email ||
    "Account";

  return (
    <header className="navbar">

      <div className="top-strip">
        Free Shipping on Orders Above ₹499 | Easy Returns
      </div>

      <div className="navbar-main">

        <Link
          to="/"
          className="navbar-logo"
          onClick={() => setMenuOpen(false)}
        >
          BuyNow<span>.</span>
        </Link>

        <div className="delivery-location">
          <MapPin size={22} />

          <div>
            <small>Deliver to</small>
            <strong>India</strong>
          </div>
        </div>

        {/* Search */}
        <form
          className="navbar-search"
          onSubmit={handleSearch}
        >
          <input
            type="text"
            placeholder="Search for products, brands and more..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            type="submit"
            aria-label="Search"
          >
            <Search size={21} />
          </button>
        </form>

        <div className="navbar-actions">

          <Link
            to={user ? "/account" : "/login"}
            className="nav-action"
          >
            <UserRound size={22} />
            <span>{user ? userName : "Login"}</span>
          </Link>

          <Link to="/orders" className="nav-action">
            <Package size={22} />
            <span>My Orders</span>
          </Link>

          <Link to="/wishlist" className="nav-action">
            <Heart size={22} />
            <span>Wishlist</span>
          </Link>

          <Link to="/cart" className="nav-action">
            <ShoppingCart size={22} />
            <span>Cart</span>
          </Link>

          {user && (
            <button
              className="nav-action"
              onClick={handleLogout}
              type="button"
            >
              <LogOut size={22} />
              <span>Logout</span>
            </button>
          )}

        </div>

        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          type="button"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </div>

      {menuOpen && (
        <div className="mobile-navbar-menu">

          {user ? (
            <>
              <Link
                to="/account"
                onClick={() => setMenuOpen(false)}
              >
                <UserRound size={17} />
                My Account - {userName}
              </Link>

              <Link
                to="/orders"
                onClick={() => setMenuOpen(false)}
              >
                <Package size={17} />
                My Orders
              </Link>

              <button
                type="button"
                onClick={handleLogout}
              >
                <LogOut size={17} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
              >
                <UserRound size={17} />
                Login
              </Link>

              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
              >
                Create Account
              </Link>
            </>
          )}

          <Link
            to="/wishlist"
            onClick={() => setMenuOpen(false)}
          >
            <Heart size={17} />
            Wishlist
          </Link>

          <Link
            to="/cart"
            onClick={() => setMenuOpen(false)}
          >
            <ShoppingCart size={17} />
            Cart
          </Link>

          <Link
            to="/products"
            onClick={() => setMenuOpen(false)}
          >
            All Products
          </Link>

        </div>
      )}

    </header>
  );
};

export default Navbar;