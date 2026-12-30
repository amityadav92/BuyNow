import React from "react";
import { Link, useLocation } from "react-router-dom";

import {
  Gift,
  Smartphone,
  Shirt,
  Laptop,
  Watch,
  Sparkles,
  House,
  Dumbbell
} from "lucide-react";

import "./CategoryBar.css";

const categories = [
  {
    name: "All Categories",
    icon: Gift,
    category: "All"
  },
  {
    name: "Mobiles",
    icon: Smartphone,
    category: "Mobiles"
  },
  {
    name: "Fashion",
    icon: Shirt,
    category: "Fashion"
  },
  {
    name: "Electronics",
    icon: Laptop,
    category: "Electronics"
  },
  {
    name: "Watches",
    icon: Watch,
    category: "Watches"
  },
  {
    name: "Beauty",
    icon: Sparkles,
    category: "Beauty"
  },
  {
    name: "Home & Kitchen",
    icon: House,
    category: "Home"
  },
  {
    name: "Sports",
    icon: Dumbbell,
    category: "Sports"
  }
];

const CategoryBar = () => {
  const location = useLocation();

  const selectedCategory = new URLSearchParams(
    location.search
  ).get("category");

  return (
    <nav className="category-bar">
      <div className="category-container">

        {categories.map((item) => {
          const Icon = item.icon;

          const isActive =
            location.pathname === "/products" &&
            (
              item.category === "All"
                ? !selectedCategory
                : selectedCategory?.toLowerCase() ===
                  item.category.toLowerCase()
            );

          return (
            <Link
              to={
                item.category === "All"
                  ? "/products"
                  : `/products?category=${encodeURIComponent(
                      item.category
                    )}`
              }
              className={`category-item ${
                isActive ? "active-category-bar" : ""
              }`}
              key={item.category}
            >
              <Icon size={20} strokeWidth={1.8} />

              <span>{item.name}</span>
            </Link>
          );
        })}

      </div>
    </nav>
  );
};

export default CategoryBar;