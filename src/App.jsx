import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Navbar from "./navbar/Navbar";
import Footer from "./footer/Footer";
import Chatbot from "./chatbot/Chatbot";
import Cart from "./pages/Cart";
import useCart from "./pages/hooks/useCart";
function App() {
  const { cart, handleAddToCart, handleRemoveFromCart } = useCart();
  return (
    <>
      <Navbar cartCount={cart.length} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/products"
          element={<Products handleAddToCart={handleAddToCart} />}
        />
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cart}
              handleRemoveFromCart={handleRemoveFromCart}
            />
          }
        />
      </Routes>
      <Chatbot />
      <Footer />
    </>
  );
}

export default App;
