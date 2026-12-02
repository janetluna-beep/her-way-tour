import logo from "../assets/img/logo.png";

// TODO: replace these placeholders with the real booking details
export const CONTACT = {
  book: "mailto:bookings@example.com?subject=Her%20Way%20Tour%20Booking",
  phone: "tel:+630000000000",
  website: "#top",
};

export default function Contact() {
  return (
    <section className="section" id="book" aria-labelledby="book-title">
      <h2 className="section-title" id="book-title">
        Ready to taste it for real?
      </h2>
      <p className="section-sub">
        You played the game — now live it. Book the Her Way Tour Package and
        make kesong puti with your own hands in Sta. Cruz, Laguna.
      </p>
      <div className="card" style={{ maxWidth: "34rem", margin: "0 auto", textAlign: "center" }}>
        <img src={logo} alt="" style={{ width: 96, margin: "0 auto 0.75rem" }} />
        <p>
          Round-trip transport, a cozy stay, 5 meals, travel insurance, a
          friendly guide, and the Kabisera Cultural Night — all wrapped up like
          a perfect kesong puti. 🍃
        </p>
        <div className="contact-buttons">
          <a className="btn" href={CONTACT.book}>
            Book Now
          </a>
          <a className="btn alt" href={CONTACT.phone}>
            Contact Us
          </a>
          <a className="btn ghost" href={CONTACT.website}>
            Website
          </a>
        </div>
      </div>
    </section>
  );
}
