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
    backgroundColor:
      hovered === name ? "rgba(255,255,255,0.2)" : "transparent",
  });

  return (
    <nav className="navbar">
      {/* Logo */}
      <h2 className="logo">🛒 MyStore</h2>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="searchForm">
        <input
          type="text"
          placeholder="Search for products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="searchInput"
        />
        <button type="submit" className="searchBtn">
          🔍
        </button>
      </form>

      {/* Menu Links */}
      <div className="navLinks">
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