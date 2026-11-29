export const metadata = {
  title: "Contact Us — Aura",
};

export default function ContactPage() {
  return (
    <div style={{ maxWidth: "1000px", margin: "2rem auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem" }}>
      
      {/* Contact Info */}
      <div style={{ padding: "2rem" }}>
        <h1 style={{ fontSize: "2.5rem", fontWeight: "700", marginBottom: "1rem", letterSpacing: "-0.5px" }}>
          Get in touch
        </h1>
        <p style={{ color: "var(--text-muted)", lineHeight: "1.6", marginBottom: "2.5rem" }}>
          Have a question about an order, a product, or just want to say hi? We'd love to hear from you. Our team usually responds within 24 hours.
        </p>

        <div style={{ marginBottom: "2rem" }}>
          <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>📍 Visit Us</h3>
          <p style={{ color: "var(--text-muted)" }}>123 Commerce Street<br />New York, NY 10001</p>
        </div>
        
        <div style={{ marginBottom: "2rem" }}>
          <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>📞 Call Us</h3>
          <p style={{ color: "var(--text-muted)" }}>+1 (555) 123-4567</p>
        </div>

        <div>
          <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>✉️ Email Us</h3>
          <p style={{ color: "var(--text-muted)" }}>support@aura-store.com</p>
        </div>
      </div>

      {/* Contact Form */}
      <div style={{ background: "#fff", padding: "2.5rem", borderRadius: "16px", border: "1px solid var(--border-color)" }}>
        <form className="form" style={{ margin: 0, padding: 0, boxShadow: "none", border: "none" }}>
          <div className="field">
            <label>Full Name</label>
            <input type="text" placeholder="Jane Doe" required />
          </div>
          <div className="field">
            <label>Email Address</label>
            <input type="email" placeholder="jane@example.com" required />
          </div>
          <div className="field">
            <label>Message</label>
            <textarea rows="5" placeholder="How can we help you?" required></textarea>
          </div>
          <button type="button" className="btn primary block" style={{ marginTop: "1rem" }}>
            Send Message
          </button>
        </form>
      </div>

    </div>
  );
}