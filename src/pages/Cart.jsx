import { MdDelete } from "react-icons/md";
function Cart({ cartItems, handleRemoveFromCart }) {
  if (!Array.isArray(cartItems) || cartItems.length == 0) {
    return <h3>Your Cart is empty😔</h3>;
  }
  const count = cartItems.length;
  let res = 0;
  for (let i = 0; i < cartItems.length; i++) {
    res = res + cartItems[i].price;
  }
  console.log("res", res);
  return (
    <div>
      {cartItems.map((item) => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <p>price: ₹{item.price}</p>
          <p>Net Weight: {item.quantity} GM</p>
          <button onClick={() => handleRemoveFromCart(item.id)}>
            <MdDelete />
          </button>
        </div>
      ))}
      <h1>Your Total Cart Items: {count}</h1>
      <h4>Price details:</h4>
      <h5>Total Amount: ₹{res}</h5>
      <button>Buy Now</button>
    </div>
  );
}

export default Cart;
