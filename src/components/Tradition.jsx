const TIMELINE = [
  {
    emoji: "🐃",
    title: "Carabao country",
    text: "For generations, farming families around Laguna have raised carabaos — gentle water buffalo whose rich milk is the heart of kesong puti.",
  },
  {
    emoji: "🏺",
    title: "A Spanish-era recipe",
    text: "The cheesemaking tradition dates back to the Spanish colonial era, when techniques for curdling milk with vinegar or rennet took root in Laguna's towns.",
  },
  {
    emoji: "🍃",
    title: "Wrapped by hand",
    text: "Each soft white round is still shaped by hand and wrapped in fresh banana leaves — no plastic, just as it has always been.",
  },
  {
    emoji: "🎉",
    title: "The Kesong Puti Festival",
    text: "Sta. Cruz, Laguna celebrates its signature cheese with a lively festival of street dancing, food fairs, and community pride.",
  },
];

export default function Tradition() {
  return (
    <section className="section" id="tradition" aria-labelledby="tradition-title">
      <h2 className="section-title" id="tradition-title">
        A Taste of Tradition
      </h2>
      <p className="section-sub">
        Kesong puti isn't just cheese — it's a story of carabaos, colonial-era
        kitchens, and a town that throws a festival for its favorite food.
      </p>
      <div className="timeline">
        {TIMELINE.map((item) => (
          <div className="timeline-item" key={item.title}>
            <span className="timeline-badge" aria-hidden="true">
              {item.emoji}
            </span>
            <div className="card" style={{ flex: 1 }}>
              <h3 style={{ fontSize: "1.6rem" }}>{item.title}</h3>
              <p style={{ margin: "0.25rem 0 0" }}>{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
