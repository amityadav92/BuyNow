import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, Tag, Truck, ShieldCheck, Headphones } from "lucide-react";

import products from "../data/products";
import ProductCard from "../components/ProductCard";

import "./Home.css";

// Home Page
const Home = () => {

  // Product Categories
  const featuredProducts = products.slice(0, 8);

  const trendingProducts = products.filter(
    (product) => product.badge === "Trending"
  );

  const bestSellers = products.filter(
    (product) => product.badge === "Best Seller"
  );

  const dealsProducts = products.filter(
    (product) => product.oldPrice > product.price
  ).slice(0, 4);

  return (
    <main className="home-page">

      {/* Hero Slider */}
      <section className="home-hero">
        <div className="home-hero-content">
          <span>BIGGEST SALE OF THE SEASON</span>

          <h1>
            Shop Smart.
            <br />
            Live Better.
          </h1>

          <p>
            Discover amazing products at unbeatable prices.
            Find everything you love in one place.
          </p>

          <Link to="/products" className="home-hero-btn">
            Shop Now <ArrowRight size={18} />
          </Link>
        </div>

        <div className="home-hero-image">
          <img
            src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1000"
            alt="Shopping collection"
          />
        </div>
      </section>

      {/* Service Features */}
      <section className="service-section">

        <div className="service-card">
          <Truck size={28} />
          <div>
            <h4>Free Shipping</h4>
            <p>On orders above ₹499</p>
          </div>
        </div>

        <div className="service-card">
          <ShieldCheck size={28} />
          <div>
            <h4>Secure Payment</h4>
            <p>100% secure checkout</p>
          </div>
        </div>

        <div className="service-card">
          <Headphones size={28} />
          <div>
            <h4>24/7 Support</h4>
            <p>We're here to help</p>
          </div>
        </div>

        <div className="service-card">
          <Tag size={28} />
          <div>
            <h4>Best Prices</h4>
            <p>Great deals every day</p>
          </div>
        </div>

      </section>

      {/* Featured Products */}
      <section className="home-product-section">

        <div className="section-heading">
          <div>
            <span>HANDPICKED FOR YOU</span>
            <h2>Featured Products</h2>
          </div>

          <Link to="/products">
            View All <ArrowRight size={17} />
          </Link>
        </div>

        <div className="home-product-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </section>

      {/* Deals Section */}
      <section className="deals-section">

        <div className="section-heading">
          <div>
            <span>LIMITED TIME OFFERS</span>
            <h2>
              <Clock size={24} /> Deals of the Day
            </h2>
          </div>

          <Link to="/products">
            View All <ArrowRight size={17} />
          </Link>
        </div>

        <div className="home-product-grid">
          {dealsProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </section>

      {/* Promotional Banner */}
      <section className="promo-section">

        <div className="promo-content">
          <span>EXCLUSIVE OFFER</span>

          <h2>
            Upgrade Your
            <br />
            Shopping Experience
          </h2>

          <p>
            Explore our latest collection and discover
            amazing deals on your favourite products.
          </p>

          <Link to="/products" className="promo-btn">
            Explore Collection <ArrowRight size={18} />
          </Link>
        </div>

        <div className="promo-image">
          <img
            src="https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800"
            alt="Shopping promotion"
          />
        </div>

      </section>

      {/* Trending Products */}
      <section className="home-product-section">

        <div className="section-heading">
          <div>
            <span>WHAT'S POPULAR</span>
            <h2>Trending Products</h2>
          </div>

          <Link to="/products">
            View All <ArrowRight size={17} />
          </Link>
        </div>

        <div className="home-product-grid">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </section>

      {/* Best Sellers */}
      <section className="home-product-section">

        <div className="section-heading">
          <div>
            <span>CUSTOMER FAVOURITES</span>
            <h2>Best Sellers</h2>
          </div>

          <Link to="/products">
            View All <ArrowRight size={17} />
          </Link>
        </div>

        <div className="home-product-grid">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </section>

      {/* Newsletter */}
      <section className="newsletter-section">

        <div className="newsletter-content">
          <span>STAY UPDATED</span>

          <h2>Get Exclusive Offers & Updates</h2>

          <p>
            Subscribe to our newsletter and never miss
            exciting deals and new arrivals.
          </p>

          <form
            className="newsletter-form"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for subscribing!");
              e.target.reset();
            }}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              required
            />

            <button type="submit">
              Subscribe
            </button>
          </form>
        </div>

      </section>

    </main>
  );
};

export default Home;