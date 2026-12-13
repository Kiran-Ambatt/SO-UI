import { useEffect, useState } from "react";

function useCart() {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || [],
  );
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);
  const handleAddToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
    //console.log("Added To Cart", product);
    alert("Added To Cart" + JSON.stringify(product));
  };
  const handleRemoveFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
    alert("Item removed from cart");
  };
  return { cart, handleAddToCart, handleRemoveFromCart };
}
export default useCart;
