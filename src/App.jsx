import { BrowserRouter, Routes, Route } from "react-router-dom";

import { ShopProvider } from "./context/ShopContext";

import Navbar from "./components/Navbar";
import CategoryBar from "./components/CategoryBar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Orders from "./pages/Orders";
import OrderDetails from "./pages/OrderDetails";
import Account from "./pages/Account";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ChangePassword from "./pages/ChangePassword";
import ForgotPassword from "./pages/ForgotPassword";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <ShopProvider>
      <BrowserRouter>
        <Navbar />
        <CategoryBar />

        <Routes>

          {/* Public Routes */}

          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />

          {/* Protected Routes */}

          <Route element={<ProtectedRoute />}>
            <Route
              path="/change-password"
              element={<ChangePassword />}
            />

            <Route
              path="/checkout"
              element={<Checkout />}
            />

            <Route
              path="/order-success"
              element={<OrderSuccess />}
            />

            <Route
              path="/orders"
              element={<Orders />}
            />

            <Route
              path="/order-details/:id"
              element={<OrderDetails />}
            />

            <Route
              path="/account"
              element={<Account />}
            />
          </Route>

          {/* 404 Route */}

          <Route path="*" element={<NotFound />} />

        </Routes>
      </BrowserRouter>
    </ShopProvider>
  );
}

export default App;