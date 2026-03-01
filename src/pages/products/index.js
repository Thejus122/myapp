import { useEffect, useState } from "react";
import { useCart } from "../../context/CartContext";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 style={{ padding: "40px" }}>Loading products...</h2>;
  }

  return (
    <div className="container" style={{ padding: "30px 0" }}>
      <h2 className="section-title">All Products</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px"
        }}
      >
        {products.map((product) => (
          <div key={product.id} className="card">
            <img
              src={product.image}
              alt={product.title}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "contain"
              }}
            />

            <h4 style={{ marginTop: "10px", fontSize: "14px" }}>
              {product.title}
            </h4>

            <p style={{ fontWeight: "bold", color: "#2874f0" }}>
              ₹{Math.round(product.price * 80)}
            </p>

            <p style={{ color: "#fbc02d" }}>
              ⭐ {product.rating.rate}
            </p>

          <button
  onClick={() => addToCart(product)}
  style={{
    marginTop: "10px",
    padding: "8px 15px",
    background: "#057142",
    color: "white",
    borderRadius: "4px"
  }}
>
  Add to Cart
</button>
          </div>
        ))}
      </div>
    </div>
  );
}