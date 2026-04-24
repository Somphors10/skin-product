import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import CartPanel from "./components/CartPanel";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import RoutinePage from "./pages/RoutinePage";
import ContactPage from "./pages/ContactPage";
import { products } from "./data/products";

function App() {
  const location = useLocation();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState({});

  const cartEntries = useMemo(
    () =>
      products
        .filter((product) => cartItems[product.id] > 0)
        .map((product) => ({ product, quantity: cartItems[product.id] })),
    [cartItems]
  );

  const cartCount = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartEntries]
  );

  const totalAmount = useMemo(
    () =>
      cartEntries.reduce(
        (sum, entry) => sum + entry.product.price * entry.quantity,
        0
      ),
    [cartEntries]
  );

  const addToCart = (productId) => {
    setCartItems((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
  };

  const decreaseQuantity = (productId) => {
    setCartItems((prev) => {
      const nextQuantity = (prev[productId] || 0) - 1;
      if (nextQuantity <= 0) {
        const updated = { ...prev };
        delete updated[productId];
        return updated;
      }
      return { ...prev, [productId]: nextQuantity };
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => {
      const updated = { ...prev };
      delete updated[productId];
      return updated;
    });
  };

  return (
    <div className={isDarkMode ? "dark" : ""}>
      <div className="min-h-screen bg-rose-50/40 text-slate-800 dark:bg-slate-950 dark:text-slate-100">
        <Navbar
          cartCount={cartCount}
          isDarkMode={isDarkMode}
          isMenuOpen={isMenuOpen}
          onCloseMenu={() => setIsMenuOpen(false)}
          onToggleDarkMode={() => setIsDarkMode((prev) => !prev)}
          onToggleMenu={() => setIsMenuOpen((prev) => !prev)}
          onOpenCart={() => setIsCartOpen(true)}
        />

        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <HomePage onAddToCart={addToCart} />
              }
            />
            <Route
              path="/products"
              element={
                <ProductsPage onAddToCart={addToCart} />
              }
            />
            <Route
              path="/products/:productId"
              element={<ProductDetailPage onAddToCart={addToCart} />}
            />
            <Route path="/routine" element={<RoutinePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>

        <Footer />

        <CartPanel
          isOpen={isCartOpen}
          cartEntries={cartEntries}
          totalAmount={totalAmount}
          onClose={() => setIsCartOpen(false)}
          onIncrease={addToCart}
          onDecrease={decreaseQuantity}
          onRemove={removeFromCart}
        />
      </div>
    </div>
  );
}

export default App;
