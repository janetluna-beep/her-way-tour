export default function Contact() {
  return (
    <section className="section" id="book" aria-labelledby="book-title">
      <h2 className="section-title" id="book-title">
        Ready to Taste It for Real?
      </h2>
      <p className="section-sub">
        You played the game — now live it. Book the Her Way Tour Package and
        make kesong puti with your own hands in Sta. Cruz, Laguna.
      </p>
      <div className="card" style={{ maxWidth: "36rem", margin: "0 auto", textAlign: "center" }}>
        <p style={{ fontSize: "1.15rem", fontWeight: 700 }}>
          Round-trip transport, cozy stay, 5 meals, insurance, a friendly guide,
          and a seat at the Kabisera Cultural Night — all wrapped up like a
          perfect kesong puti. 🍃
        </p>
        <div className="contact-buttons">
          <a className="btn" href="mailto:bookings@example.com?subject=Her%20Way%20Tour%20Booking">
            📩 Book Now
          </a>
          <a className="btn alt" href="tel:+630000000000">
            📞 Contact Us
          </a>
          <a className="btn ghost" href="#top">
            🌐 Website
          </a>
        </div>
        <p style={{ marginTop: "1rem", color: "var(--ink-soft)", fontSize: "0.9rem" }}>
          (Swap in your real email, phone number, and website link here.)
        </p>
      </div>
    </section>
  );
}
