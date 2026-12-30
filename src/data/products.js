// All Products Data

const products = [
  // Mobiles
  {
    id: 1,
    name: "Apple iPhone 16",
    category: "Mobiles",
    price: 69999,
    oldPrice: 79999,
    rating: 4.8,
    reviews: 245,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600",
    description: "Experience powerful performance and stunning photography with Apple iPhone 16."
  },
  {
    id: 2,
    name: "Samsung Galaxy S25",
    category: "Mobiles",
    price: 74999,
    oldPrice: 84999,
    rating: 4.7,
    reviews: 189,
    badge: "Trending",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
    description: "Premium smartphone with advanced features and powerful performance."
  },
  {
    id: 3,
    name: "OnePlus Nord 5",
    category: "Mobiles",
    price: 29999,
    oldPrice: 34999,
    rating: 4.5,
    reviews: 156,
    badge: "New",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600",
    description: "Powerful smartphone with a beautiful display and smooth performance."
  },

  // Fashion
  {
    id: 4,
    name: "Premium Sneakers",
    category: "Fashion",
    price: 1999,
    oldPrice: 2999,
    rating: 4.6,
    reviews: 156,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    description: "Stylish and comfortable sneakers for everyday use."
  },
  {
    id: 5,
    name: "Men's Casual Jacket",
    category: "Fashion",
    price: 2499,
    oldPrice: 3499,
    rating: 4.5,
    reviews: 87,
    badge: "Trending",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600",
    description: "Upgrade your wardrobe with this premium casual jacket."
  },
  {
    id: 6,
    name: "Classic Backpack",
    category: "Fashion",
    price: 1299,
    oldPrice: 1999,
    rating: 4.3,
    reviews: 75,
    badge: "Sale",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    description: "Spacious backpack suitable for travel and everyday use."
  },

  // Electronics
  {
    id: 7,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 2499,
    oldPrice: 3999,
    rating: 4.5,
    reviews: 120,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    description: "Enjoy immersive sound quality with wireless headphones."
  },
  {
    id: 8,
    name: "Premium Laptop",
    category: "Electronics",
    price: 55999,
    oldPrice: 65999,
    rating: 4.8,
    reviews: 210,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
    description: "Powerful laptop for productivity, entertainment and everyday work."
  },
  {
    id: 9,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 1799,
    oldPrice: 2499,
    rating: 4.4,
    reviews: 98,
    badge: "Hot Deal",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    description: "Enjoy your favourite music with powerful wireless sound."
  },

  // Watches
  {
    id: 10,
    name: "Luxury Smart Watch",
    category: "Watches",
    price: 3499,
    oldPrice: 4999,
    rating: 4.6,
    reviews: 134,
    badge: "Trending",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    description: "Track fitness and stay connected with this modern smartwatch."
  },
  {
    id: 11,
    name: "Classic Wrist Watch",
    category: "Watches",
    price: 2199,
    oldPrice: 2999,
    rating: 4.5,
    reviews: 89,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600",
    description: "Elegant wristwatch with a timeless design."
  },

  // Beauty
  {
    id: 12,
    name: "Beauty Makeup Kit",
    category: "Beauty",
    price: 1499,
    oldPrice: 2199,
    rating: 4.4,
    reviews: 76,
    badge: "New",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600",
    description: "A beautiful makeup collection for your daily beauty routine."
  },
  {
    id: 13,
    name: "Skincare Collection",
    category: "Beauty",
    price: 999,
    oldPrice: 1499,
    rating: 4.5,
    reviews: 112,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600",
    description: "Complete skincare essentials for your daily routine."
  },

  // Home and Kitchen
  {
    id: 14,
    name: "Modern Table Lamp",
    category: "Home",
    price: 1499,
    oldPrice: 2199,
    rating: 4.5,
    reviews: 92,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
    description: "Beautiful table lamp to enhance your home interior."
  },
  {
    id: 15,
    name: "Coffee Maker",
    category: "Home",
    price: 2999,
    oldPrice: 3999,
    rating: 4.4,
    reviews: 78,
    badge: "Trending",
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600",
    description: "Prepare delicious coffee at home with this modern coffee maker."
  },

  // Sports
  {
    id: 16,
    name: "Professional Football",
    category: "Sports",
    price: 899,
    oldPrice: 1299,
    rating: 4.5,
    reviews: 65,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1660926655155-8b1f8f9079f5?w=600",
    description: "Quality football suitable for practice and recreational games."
  },
  {
    id: 17,
    name: "Fitness Dumbbells",
    category: "Sports",
    price: 1499,
    oldPrice: 1999,
    rating: 4.6,
    reviews: 95,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600",
    description: "Build strength with these fitness dumbbells."
  }
];

export default products;