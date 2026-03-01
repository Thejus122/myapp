export default function Footer() {
  return (
    <footer style={{ background: "#0b6864", color: "white", marginTop: "40px" }}>
      
      <div className="container" style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "30px",
        padding: "40px 0"
      }}>
        
        {/* ABOUT */}
        <div>
          <h4>About</h4>
          <p style={linkStyle}>Contact Us</p>
          <p style={linkStyle}>About Us</p>
          <p style={linkStyle}>Careers</p>
          <p style={linkStyle}>Press</p>
        </div>

        {/* HELP */}
        <div>
          <h4>Help</h4>
          <p style={linkStyle}>Payments</p>
          <p style={linkStyle}>Shipping</p>
          <p style={linkStyle}>Cancellation</p>
          <p style={linkStyle}>FAQ</p>
        </div>

        {/* POLICY */}
        <div>
          <h4>Policy</h4>
          <p style={linkStyle}>Return Policy</p>
          <p style={linkStyle}>Terms Of Use</p>
          <p style={linkStyle}>Security</p>
          <p style={linkStyle}>Privacy</p>
        </div>

        {/* CONTACT */}
        <div>
          <h4>Mail Us:</h4>
          <p>
            MyStore Pvt Ltd,<br />
            Calicut, Kerala,<br />
            India - 673001
          </p>

          <h4 style={{ marginTop: "15px" }}>Social</h4>
          <p>Facebook | Instagram | Twitter</p>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div style={{
        borderTop: "1px solid gray",
        textAlign: "center",
        padding: "15px 0",
        fontSize: "14px"
      }}>
        © 2025 MyStore.com | All Rights Reserved
      </div>

    </footer>
  );
}

const linkStyle = {
  fontSize: "14px",
  marginTop: "8px",
  cursor: "pointer"
};