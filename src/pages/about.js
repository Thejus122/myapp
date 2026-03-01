export default function About() {
  return (
    <div className="container" style={{ padding: "40px 0" }}>
      <h2 className="section-title">About MyStore</h2>

      {/* INTRO */}
      <div className="card" style={{ marginBottom: "20px" }}>
        <p style={{ lineHeight: "1.7" }}>
          MyStore is one of India’s fastest-growing e-commerce platforms.
          Founded with a mission to provide high-quality products at affordable
          prices, we aim to create a seamless online shopping experience for
          customers across the country.
        </p>
      </div>

      {/* OUR STORY */}
      <div className="card" style={{ marginBottom: "20px" }}>
        <h3>Our Story</h3>
        <p>
          Started in 2024, MyStore began as a small online shop with a big dream.
          Today, we serve thousands of happy customers daily with products across
          electronics, fashion, home appliances, and more.
        </p>
      </div>

      {/* MISSION & VISION */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "20px",
        marginBottom: "20px"
      }}>
        <div className="card">
          <h3>Our Mission</h3>
          <p>
            To deliver exceptional value and quality products while maintaining
            trust, transparency, and customer satisfaction.
          </p>
        </div>

        <div className="card">
          <h3>Our Vision</h3>
          <p>
            To become India’s most customer-centric online marketplace.
          </p>
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <div className="card" style={{ marginBottom: "20px" }}>
        <h3>Why Choose Us?</h3>
        <ul style={{ paddingLeft: "20px", lineHeight: "1.8" }}>
          <li>✔ Fast & Secure Delivery</li>
          <li>✔ 7-Day Easy Returns</li>
          <li>✔ 24/7 Customer Support</li>
          <li>✔ Best Price Guarantee</li>
          <li>✔ Secure Payment Options</li>
        </ul>
      </div>

      {/* OUR SERVICES */}
      <div className="card" style={{ marginBottom: "20px" }}>
        <h3>Our Services</h3>
        <p>We offer a wide range of services including:</p>
        <ul style={{ paddingLeft: "20px", lineHeight: "1.8" }}>
          <li>Electronics & Gadgets</li>
          <li>Fashion & Lifestyle</li>
          <li>Home & Kitchen Appliances</li>
          <li>Mobile Accessories</li>
          <li>Bulk & Corporate Orders</li>
        </ul>
      </div>

      {/* STATS SECTION */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "20px",
        marginBottom: "20px"
      }}>
        <div className="card" style={{ textAlign: "center" }}>
          <h2>50K+</h2>
          <p>Happy Customers</p>
        </div>

        <div className="card" style={{ textAlign: "center" }}>
          <h2>10K+</h2>
          <p>Products</p>
        </div>

        <div className="card" style={{ textAlign: "center" }}>
          <h2>100+</h2>
          <p>Brands</p>
        </div>

        <div className="card" style={{ textAlign: "center" }}>
          <h2>24/7</h2>
          <p>Support</p>
        </div>
      </div>

      {/* TEAM SECTION */}
      <div className="card">
        <h3>Our Team</h3>
        <p>
          Our dedicated team of developers, designers, customer support
          executives, and logistics experts work together to ensure a smooth
          and delightful shopping experience for you.
        </p>
      </div>

    </div>
  );
}