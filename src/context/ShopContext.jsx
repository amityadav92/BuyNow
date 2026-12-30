import React, {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const ShopContext = createContext();

const getStoredData = (key) => {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

const getValidQuantity = (quantity) => {
  const value = Math.floor(Number(quantity));

  return Number.isFinite(value) && value > 0 ? value : 1;
};

export const ShopProvider = ({ children }) => {

  const [cart, setCart] = useState(() =>
    getStoredData("cart")
  );

  const [wishlist, setWishlist] = useState(() =>
    getStoredData("wishlist")
  );

  // Save Cart
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Save Wishlist
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // Add To Cart
  const addToCart = (product, quantity = 1) => {
    if (
      !product ||
      product.id === undefined ||
      product.id === null
    ) {
      return;
    }

    const productId = String(product.id);
    const validQuantity = getValidQuantity(quantity);

    setCart((prevCart) => {
      const existingProduct = prevCart.find(
        (item) => String(item.id) === productId
      );

      if (existingProduct) {
        return prevCart.map((item) =>
          String(item.id) === productId
            ? {
                ...item,
                quantity:
                  getValidQuantity(item.quantity) +
                  validQuantity,
              }
            : item
        );
      }

      return [
        ...prevCart,
        {
          ...product,
          quantity: validQuantity,
        },
      ];
    });
  };

  // Remove From Cart
  const removeFromCart = (id) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) => String(item.id) !== String(id)
      )
    );
  };

  // Update Quantity
  const updateQuantity = (id, quantity) => {
    const validQuantity = getValidQuantity(quantity);

    setCart((prevCart) =>
      prevCart.map((item) =>
        String(item.id) === String(id)
          ? {
              ...item,
              quantity: validQuantity,
            }
          : item
      )
    );
  };

  // Clear Cart
  const clearCart = () => {
    setCart([]);
  };

  // Check Wishlist
  const isInWishlist = (productOrId) => {
    const id =
      typeof productOrId === "object"
        ? productOrId?.id
        : productOrId;

    if (id === undefined || id === null) {
      return false;
    }

    return wishlist.some(
      (item) => String(item.id) === String(id)
    );
  };

  // Toggle Wishlist
  const toggleWishlist = (product) => {
    if (
      !product ||
      product.id === undefined ||
      product.id === null
    ) {
      return;
    }

    setWishlist((prevWishlist) => {
      const exists = prevWishlist.some(
        (item) => String(item.id) === String(product.id)
      );

      if (exists) {
        return prevWishlist.filter(
          (item) => String(item.id) !== String(product.id)
        );
      }

      return [...prevWishlist, product];
    });
  };

  // Cart Count
  const cartCount = cart.reduce(
    (total, item) =>
      total + getValidQuantity(item.quantity),
    0
  );

  // Cart Total
  const cartTotal = cart.reduce(
    (total, item) =>
      total +
      Number(item.price || 0) *
      getValidQuantity(item.quantity),
    0
  );

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isInWishlist,
        toggleWishlist,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

// Custom Hook
export const useShop = () => {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error(
      "useShop must be used inside ShopProvider"
    );
  }

  return context;
};

export default ShopContext;
