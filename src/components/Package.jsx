import { INCLUDES, HIGHLIGHTS } from "../data/content";

export default function Package() {
  return (
    <div className="package-wrap">
      <section className="section" id="package" aria-labelledby="package-title">
        <h2 className="section-title" id="package-title">
          The Her Way Tour Package
        </h2>
        <p className="section-sub">
          A Taste of Tradition · Sta. Cruz, Laguna — a 2-day, 1-night getaway
          built around the Kesong Puti Festival.
        </p>

        <div className="package-grid">
          <div className="card">
            <h3>📦 Includes</h3>
            <ul className="includes-list">
              {INCLUDES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h3>✨ Highlights</h3>
            <div className="highlights">
              {HIGHLIGHTS.map((item) => (
                <div className="highlight" key={item.title}>
                  <span className="emoji" aria-hidden="true">
                    {item.emoji}
                  </span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
