import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import Cart from "./Cart";

function Products({ handleAddToCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    const response = await axios.get("http://localhost:5095/api/Products");
    setProducts(response.data);
  };

  /* useEffect(() => {
    console.log("cart is", cart);
  }, [cart]); */
  return (
    <div>
      <h1> Our Products</h1>

      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={handleAddToCart}
        />
      ))}
    </div>
  );
}

export default Products;
