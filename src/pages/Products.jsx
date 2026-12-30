import React, { useState, useMemo, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";

import {
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  X,
  PackageSearch
} from "lucide-react";

import products from "../data/products";
import ProductCard from "../components/ProductCard";

import "./Products.css";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const categories = [
    "All",
    "Mobiles",
    "Fashion",
    "Electronics",
    "Watches",
    "Beauty",
    "Home & Kitchen",
    "Sports"
  ];

  const normalizeCategory = (value) => {
    const normalized = String(value || "")
      .trim()
      .toLowerCase();

    if (
      normalized === "home" ||
      normalized === "home & kitchen"
    ) {
      return "home";
    }

    return normalized;
  };

  const getValidCategory = (value) => {
    const found = categories.find(
      (item) =>
        normalizeCategory(item) === normalizeCategory(value)
    );

    return found || "All";
  };

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const [category, setCategory] = useState(() =>
    getValidCategory(searchParams.get("category"))
  );

  const [sort, setSort] = useState("default");
  const [showFilters, setShowFilters] = useState(false);

  // Sync URL parameters
  useEffect(() => {
    setCategory(
      getValidCategory(searchParams.get("category"))
    );

    setSearch(searchParams.get("search") || "");
  }, [searchParams]);

  // Change category
  const handleCategoryChange = (selectedCategory) => {
    setCategory(selectedCategory);
    setShowFilters(false);

    const params = {};

    if (selectedCategory !== "All") {
      params.category = selectedCategory;
    }

    if (search.trim()) {
      params.search = search.trim();
    }

    setSearchParams(params);
  };

  // Search products
  const handleSearch = (e) => {
    e.preventDefault();

    const params = {};

    if (category !== "All") {
      params.category = category;
    }

    if (search.trim()) {
      params.search = search.trim();
    }

    setSearchParams(params);
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (search.trim()) {
      const searchValue = search.trim().toLowerCase();

      result = result.filter((product) =>
        [
          product.name,
          product.category,
          product.description
        ].some((value) =>
          String(value || "")
            .toLowerCase()
            .includes(searchValue)
        )
      );
    }

    if (category !== "All") {
      result = result.filter(
        (product) =>
          normalizeCategory(product.category) ===
          normalizeCategory(category)
      );
    }

    if (sort === "low-high") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high-low") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    if (sort === "name") {
      result.sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    return result;
  }, [search, category, sort]);

  // Clear filters
  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setSort("default");
    setSearchParams({});
    setShowFilters(false);
  };

  return (
    <main className="products-page">

      <section className="products-header">
        <div>
          <span>EXPLORE OUR COLLECTION</span>

          <h1>Our Products</h1>

          <p>
            Discover amazing products at the best prices.
            Find everything you need in one place.
          </p>
        </div>

        <div className="products-header-image">
          <PackageSearch size={90} />
        </div>
      </section>

      <div className="products-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>Products</span>
      </div>

      <section className="products-container">

        <div className="products-top">
          <div>
            <h2>
              {category === "All"
                ? "All Products"
                : category}
            </h2>

            <p>
              Showing {filteredProducts.length} of{" "}
              {products.length} products
            </p>
          </div>

          <button
            className="mobile-filter-btn"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal size={18} />
            Filters
          </button>
        </div>

        <div className="products-layout">

          <aside
            className={`products-sidebar ${
              showFilters ? "show-sidebar" : ""
            }`}
          >
            <div className="sidebar-heading">
              <h3>
                <SlidersHorizontal size={19} />
                Filters
              </h3>

              <button onClick={clearFilters}>
                Clear All
              </button>

              <button
                className="close-filter"
                onClick={() => setShowFilters(false)}
              >
                <X size={20} />
              </button>
            </div>

            {/* Categories */}
            <div className="filter-group">
              <h4>Categories</h4>

              <div className="category-filter-list">
                {categories.map((item) => (
                  <button
                    key={item}
                    className={
                      normalizeCategory(category) ===
                      normalizeCategory(item)
                        ? "active-category"
                        : ""
                    }
                    onClick={() =>
                      handleCategoryChange(item)
                    }
                  >
                    <span>{item}</span>

                    {normalizeCategory(category) ===
                      normalizeCategory(item) && (
                      <span className="category-check">
                        ✓
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Sorting */}
            <div className="filter-group">
              <h4>Sort By</h4>

              <div className="sort-filter-list">

                <label>
                  <input
                    type="radio"
                    name="sort"
                    value="default"
                    checked={sort === "default"}
                    onChange={(e) =>
                      setSort(e.target.value)
                    }
                  />
                  Recommended
                </label>

                <label>
                  <input
                    type="radio"
                    name="sort"
                    value="low-high"
                    checked={sort === "low-high"}
                    onChange={(e) =>
                      setSort(e.target.value)
                    }
                  />
                  Price: Low to High
                </label>

                <label>
                  <input
                    type="radio"
                    name="sort"
                    value="high-low"
                    checked={sort === "high-low"}
                    onChange={(e) =>
                      setSort(e.target.value)
                    }
                  />
                  Price: High to Low
                </label>

                <label>
                  <input
                    type="radio"
                    name="sort"
                    value="rating"
                    checked={sort === "rating"}
                    onChange={(e) =>
                      setSort(e.target.value)
                    }
                  />
                  Highest Rated
                </label>

                <label>
                  <input
                    type="radio"
                    name="sort"
                    value="name"
                    checked={sort === "name"}
                    onChange={(e) =>
                      setSort(e.target.value)
                    }
                  />
                  Name: A to Z
                </label>

              </div>
            </div>

            <button
              className="sidebar-apply-btn"
              onClick={() => setShowFilters(false)}
            >
              Apply Filters
            </button>

          </aside>

          <div className="products-content">

            {/* Search and Sort */}
            <div className="products-toolbar">

              <form
                className="products-search"
                onSubmit={handleSearch}
              >
                <Search size={19} />

                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");

                      const params = {};

                      if (category !== "All") {
                        params.category = category;
                      }

                      setSearchParams(params);
                    }}
                    aria-label="Clear search"
                  >
                    <X size={17} />
                  </button>
                )}

                <button
                  type="submit"
                  aria-label="Search products"
                >
                  <Search size={18} />
                </button>

              </form>

              <div className="products-sort">
                <ArrowUpDown size={18} />

                <select
                  value={sort}
                  onChange={(e) =>
                    setSort(e.target.value)
                  }
                >
                  <option value="default">
                    Recommended
                  </option>

                  <option value="low-high">
                    Price: Low to High
                  </option>

                  <option value="high-low">
                    Price: High to Low
                  </option>

                  <option value="rating">
                    Highest Rated
                  </option>

                  <option value="name">
                    Name: A to Z
                  </option>
                </select>
              </div>

            </div>

            {/* Active Filter */}
            <div className="active-filter">
              <span>
                Category:{" "}
                <strong>{category}</strong>
              </span>

              {category !== "All" && (
                <button
                  onClick={() =>
                    handleCategoryChange("All")
                  }
                >
                  Remove <X size={14} />
                </button>
              )}
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className="products-grid">

                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))}

              </div>
            ) : (
              <div className="products-empty">
                <PackageSearch size={65} />

                <h2>No Products Found</h2>

                <p>
                  Sorry, we couldn't find any products
                  matching your search.
                </p>

                <button onClick={clearFilters}>
                  Clear Filters
                </button>
              </div>
            )}

          </div>
        </div>
      </section>
    </main>
  );
};

export default Products;