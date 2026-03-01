export default function Contact() {
  return (
    <div className="container" style={{ padding: "40px 0" }}>
      <h2 className="section-title">Contact Us</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
          gap: "30px",
        }}
      >
        {/* CONTACT FORM */}
        <div className="card">
          <h3>Send Us a Message</h3>

          <form>
            <input type="text" placeholder="Full Name" style={inputStyle} />
            <input type="email" placeholder="Email Address" style={inputStyle} />
            <input type="text" placeholder="Phone Number" style={inputStyle} />
            <input type="text" placeholder="Order ID (if any)" style={inputStyle} />

            <select style={inputStyle}>
              <option>Select Department</option>
              <option>Customer Support</option>
              <option>Returns & Refund</option>
              <option>Technical Support</option>
              <option>Bulk Orders</option>
              <option>Business Inquiry</option>
            </select>

            <textarea
              rows="5"
              placeholder="Write your message here..."
              style={inputStyle}
            />

            <button
              type="submit"
              style={{
                padding: "10px",
                background: "#2874f0",
                color: "white",
                borderRadius: "4px",
                marginTop: "10px",
              }}
            >
              Submit Message
            </button>
          </form>
        </div>

        {/* CONTACT DETAILS */}
        <div className="card">
          <h3>Customer Support</h3>

          <p><strong>Email:</strong> support@mystore.com</p>
          <p><strong>Phone:</strong> +91 98765 43210</p>
          <p><strong>Toll-Free:</strong> 1800-123-4567</p>

          <h4 style={{ marginTop: "20px" }}>Corporate Office</h4>
          <p>
            MyStore Pvt Ltd<br />
            3rd Floor, Tech Park<br />
            Calicut, Kerala, India<br />
            PIN: 673001
          </p>

          <h4 style={{ marginTop: "20px" }}>Working Hours</h4>
          <p>Monday – Saturday: 9:00 AM – 8:00 PM</p>
          <p>Sunday: 10:00 AM – 5:00 PM</p>

          <h4 style={{ marginTop: "20px" }}>Social Media</h4>
          <p>Facebook | Instagram | Twitter | LinkedIn</p>
        </div>
      </div>

      {/* FAQ SECTION */}
      <div className="card" style={{ marginTop: "40px" }}>
        <h3>Frequently Asked Questions</h3>

        <p><strong>1. How can I track my order?</strong></p>
        <p>You can track your order from your account dashboard under “My Orders”.</p>

        <p><strong>2. What is your return policy?</strong></p>
        <p>We offer 7-day easy returns on most products.</p>

        <p><strong>3. How long does delivery take?</strong></p>
        <p>Delivery usually takes 3-7 business days depending on location.</p>

        <p><strong>4. Do you offer international shipping?</strong></p>
        <p>Currently, we ship only within India.</p>
      </div>

      {/* GOOGLE MAP EMBED */}
      <div style={{ marginTop: "40px" }}>
        <h3 style={{ marginBottom: "15px" }}>Our Location</h3>
        <iframe
          src="https://www.google.com/maps?q=calicut,kerala&output=embed"
          width="100%"
          height="300"
          style={{ borderRadius: "8px" }}
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "10px",
  borderRadius: "4px",
  border: "1px solid #ccc",
};