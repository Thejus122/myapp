"use client";

import { useEffect, useState } from "react";
import Link from "next/link";


export default function Home() {
  const [products, setProducts] = useState([]);
  const [bannerProduct, setBannerProduct] = useState(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);

        const samsungMonitor = data.find((item) =>
          item.title.includes("Samsung 49-Inch")
        );

        setBannerProduct(samsungMonitor);
      });
  }, []);

  return (
    <div>
      {/* ================= SAMSUNG BANNER ================= */}
      {bannerProduct && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "linear-gradient(to right, #06604f, #06604f)",
            color: "white",
            padding: "70px 50px",
            flexWrap: "wrap",
          }}
        >
          <div style={{ maxWidth: "450px" }}>
            <h1 style={{ fontSize: "30px" }}>
               Samsung Curved Gaming Monitor
            </h1>

            <h2 style={{ margin: "20px 0" }}>
              {bannerProduct.title}
            </h2>

            <p style={{ opacity: 0.9 }}>
              {bannerProduct.description.slice(0, 140)}...
            </p>

            <h2 style={{ color: "#00e5ff", marginTop: "15px" }}>
              ₹{Math.round(bannerProduct.price * 80)}
            </h2>

            <p>
              ⭐ {bannerProduct.rating?.rate} (
              {bannerProduct.rating?.count} Reviews)
            </p>

            <Link href="/products">
              <button
                style={{
                  marginTop: "25px",
                  padding: "14px 30px",
                  background: "#dff9f1",
                  color: "black",
                  fontWeight: "bold",
                  borderRadius: "5px",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Buy Now
              </button>
            </Link>
          </div>

          <img
            src={bannerProduct.image}
            alt={bannerProduct.title}
            style={{
              height: "320px",
              objectFit: "contain",
              marginTop: "20px",
            }}
          />
        </div>
      )}

      {/* ================= JEWELLERY SECTION ================= */}
      <div style={{ padding: "50px" }}>
        <h2 style={{ marginBottom: "25px" }}>Jewellery</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
          }}
        >
          {products
            .filter((p) => p.category === "jewelery")
            .map((product) => (
              <div key={product.id} className="productCard">
                <img src={product.image} alt={product.title} />
                <h4>{product.title}</h4>
                <p style={{ fontWeight: "bold", color: "#044e41" }}>
                  ₹{Math.round(product.price * 80)}
                </p>
              </div>
            ))}
        </div>
      </div>

      {/* ================= WOMEN'S COLLECTION ================= */}
      <div style={{ padding: "50px" }}>
        <h2 style={{ marginBottom: "25px" }}>Women's Collection</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
          }}
        >
          {products
            .filter((p) => p.category === "women's clothing")
            .map((product) => (
              <div key={product.id} className="productCard">
                <img src={product.image} alt={product.title} />
                <h4>{product.title}</h4>
                <p style={{ fontWeight: "bold", color: "#e91e63" }}>
                  ₹{Math.round(product.price * 80)}
                </p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}