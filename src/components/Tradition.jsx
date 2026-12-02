import wrapped from "../assets/img/kesong-wrapped.jpg";
import plate from "../assets/img/kesong-plate.jpg";

const TIMELINE = [
  {
    emoji: "🐃",
    title: "Made from carabao milk",
    text: "Kesong puti is a soft, fresh white cheese traditionally made from the milk of the carabao (water buffalo).",
  },
  {
    emoji: "🍶",
    title: "Simple, honest process",
    text: "Warm milk, a little vinegar to curdle it, then the curds are cut, drained, and pressed — no long aging needed.",
  },
  {
    emoji: "🍃",
    title: "Wrapped in banana leaves",
    text: "Each round is wrapped by hand in banana leaves, which keep it fresh and add a gentle aroma.",
  },
  {
    emoji: "🎉",
    title: "The Kesong Puti Festival",
    text: "Sta. Cruz, Laguna celebrates its signature cheese with a vibrant festival — the heart of the Her Way tour.",
  },
];

export default function Tradition() {
  return (
    <section className="section" id="tradition" aria-labelledby="tradition-title">
      <h2 className="section-title" id="tradition-title">
        A Taste of Tradition
      </h2>
      <p className="section-sub">
        Kesong puti isn't just cheese — it's a story of carabaos, banana
        leaves, and a town that celebrates its favorite food.
      </p>

      <div className="food-strip">
        <img className="photo" src={plate} alt="Sliced kesong puti and bread on a plate" />
        <img className="photo" src={wrapped} alt="Kesong puti wrapped in banana leaves" />
      </div>

      <div className="timeline">
        {TIMELINE.map((item) => (
          <div className="timeline-item" key={item.title}>
            <span className="timeline-badge" aria-hidden="true">
              {item.emoji}
            </span>
            <div className="card" style={{ flex: 1 }}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
