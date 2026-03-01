import { useRouter } from "next/router";

const products = [
  { id: 1, name: "Laptop", price: 50000, description: "High performance laptop" },
  { id: 2, name: "Mobile", price: 20000, description: "Latest smartphone" },
  { id: 3, name: "Headphones", price: 2000, description: "Noise cancelling headphones" },
];

export default function ProductDetail() {
  const router = useRouter();
  const { id } = router.query;

  const product = products.find((p) => p.id == id);

  if (!product) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "40px" }}>
      <h1>{product.name}</h1>
      <p>Price: ₹{product.price}</p>
      <p>{product.description}</p>

      <button>Add to Cart</button>
    </div>
  );
}