import { useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import "./HeroBanner.css";

const banners = [
  {
    subtitle: "MEGA SHOPPING FESTIVAL",
    title: "Upgrade Your",
    highlight: "Lifestyle",
    description: "Discover amazing products at unbeatable prices.",
    offer: "UP TO 70% OFF",
    button: "Shop Now",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
    color: "#f5eee8",
  },
  {
    subtitle: "LATEST COLLECTION",
    title: "Style That",
    highlight: "Defines You",
    description: "Explore the latest fashion trends and collections.",
    offer: "UP TO 50% OFF",
    button: "Explore Fashion",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200",
    color: "#f2e9e7",
  },
  {
    subtitle: "TECHNOLOGY SALE",
    title: "Experience",
    highlight: "Innovation",
    description: "Discover the latest gadgets and electronics.",
    offer: "UP TO 60% OFF",
    button: "Explore Gadgets",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200",
    color: "#e9edf2",
  },
];

const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + banners.length) % banners.length
    );
  };

  const banner = banners[currentSlide];

  return (
    <section
      className="hero-section"
      style={{ backgroundColor: banner.color }}
    >
      <div className="hero-content" key={currentSlide}>
        <span className="hero-subtitle">{banner.subtitle}</span>

        <h1>
          {banner.title}
          <br />
          <span>{banner.highlight}</span>
        </h1>

        <p>{banner.description}</p>

        <div className="hero-offer">{banner.offer}</div>

        <button className="hero-button">
          {banner.button}
          <ArrowRight size={18} />
        </button>
      </div>

      <div className="hero-image">
        <img src={banner.image} alt={banner.title} />
      </div>

      <button
        className="hero-arrow hero-prev"
        onClick={prevSlide}
        aria-label="Previous banner"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        className="hero-arrow hero-next"
        onClick={nextSlide}
        aria-label="Next banner"
      >
        <ChevronRight size={24} />
      </button>

      <div className="hero-dots">
        {banners.map((_, index) => (
          <button
            key={index}
            className={currentSlide === index ? "active" : ""}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroBanner;
