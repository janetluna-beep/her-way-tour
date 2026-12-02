import { INCLUDES, ITINERARY } from "../data/content";

export default function Package() {
  return (
    <section className="section" id="package" aria-labelledby="package-title">
      <h2 className="section-title" id="package-title">
        The Her Way Tour Package
      </h2>
      <p className="section-sub">
        A 2-day getaway to Sta. Cruz, Laguna — festival fun, heritage tours,
        and your own hands-on kesong puti making experience.
      </p>

      <div className="package-grid">
        <div className="card">
          <h3 style={{ fontSize: "1.8rem", marginBottom: "0.75rem" }}>
            📦 What's included
          </h3>
          <ul className="includes-list">
            {INCLUDES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h3 style={{ fontSize: "1.8rem", marginBottom: "0.75rem" }}>
            🗺️ Your itinerary
          </h3>
          {ITINERARY.map((day) => (
            <div className="itinerary-day" key={day.day}>
              <h3>{day.day}</h3>
              <ul>
                {day.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <p style={{ textAlign: "center", marginTop: "2rem" }}>
        <a className="btn alt" href="#book">
          🧀 Book this adventure
        </a>
      </p>
    </section>
  );
}
