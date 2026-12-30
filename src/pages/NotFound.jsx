import React from "react";
import { Link } from "react-router-dom";
import { PackageSearch, ArrowLeft } from "lucide-react";
import "./NotFound.css";

const NotFound = () => {
  return (
    <main className="not-found-page">
      <div className="not-found-card">
        <PackageSearch size={75} />

        <h1>404</h1>

        <h2>Page Not Found</h2>

        <p>
          Sorry! The page you are looking for doesn't exist
          or has been moved.
        </p>

        <Link to="/" className="not-found-btn">
          <ArrowLeft size={18} />
          Back to Home
        </Link>
      </div>
    </main>
  );
};

export default NotFound;