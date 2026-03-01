import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";

export default function Navbar() {
  const [search, setSearch] = useState("");
  const [hovered, setHovered] = useState(null);
  const router = useRouter();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim() !== "") {
      router.push(`/products?search=${search}`);
    }
  };

  const linkStyle = (name) => ({
    color: "white",
    textDecoration: "none",
    fontWeight: "500",
    padding: "6px 10px",
    borderRadius: "4px",
    transition: "0.3s",
    backgroundColor: hovered === name ? "rgba(255,255,255,0.2)" : "transparent"
  });

  return (
    <nav
      style={{
        backgroundColor: "#0b6864",
        padding: "10px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
      }}
    >
      {/* Logo */}
      <h2 style={{ color: "white", margin: 0 }}>
        🛒 MyStore
      </h2>

      {/* Search Bar */}
      <form
        onSubmit={handleSearch}
        style={{
          display: "flex",
          alignItems: "center",
          backgroundColor: "white",
          borderRadius: "60px",
          overflow: "hidden",
          width: "500px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.2)"
        }}
      >
        <input
          type="text"
          placeholder="Search for products, brands and more"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: 1,
            padding: "12px",
            border: "none",
            outline: "none",
            fontSize: "14px"
          }}
        />
        <button
          type="submit"
          style={{
            backgroundColor: "#f8f7f4",
            border: "none",
            padding: "10px 12px",
            cursor: "pointer",
            fontWeight: "bold",
            transition: "0.3s"
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = "#ffd000"}
          onMouseOut={(e) => e.target.style.backgroundColor = "#ffe500"}
        >
          🔍
        </button>
      </form>

      
      <div style={{ display: "flex", gap: "20px" }}>
        {["Home", "Products", "Cart", "About", "Contact"].map((item) => (
          <Link
            key={item}
            href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
            style={linkStyle(item)}
            onMouseEnter={() => setHovered(item)}
            onMouseLeave={() => setHovered(null)}
          >
            {item}
          </Link>
        ))}
      </div>
    </nav>
  );
}