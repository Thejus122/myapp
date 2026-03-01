import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, increaseQty, decreaseQty } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return <h2 style={{ padding: "40px" }}>Your cart is empty 🛒</h2>;
  }

  return (
    <div className="container" style={{ padding: "30px 0" }}>
      <h2 className="section-title">Shopping Cart</h2>

      {cart.map((item) => (
        <div key={item.id} className="card" style={{ marginBottom: "20px" }}>
          <h4>{item.title}</h4>
          <p>Price: ₹{Math.round(item.price * 80)}</p>
          <p>Quantity: {item.quantity}</p>

          <button onClick={() => increaseQty(item.id)}>+</button>
          <button onClick={() => decreaseQty(item.id)}>-</button>
          <button onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      ))}

      <h3>Total: ₹{Math.round(total * 80)}</h3>
    </div>
  );
}