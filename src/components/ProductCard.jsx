function ProductCard({ product, addToCart }) {
  return (
    <div>
      <h1>{product.name}</h1>
      <p>price: ₹{product.price}</p>
      <p>Net Weight: {product.quantity} GM</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;
