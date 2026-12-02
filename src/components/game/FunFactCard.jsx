export default function FunFactCard({ fact, score }) {
  return (
    <div className="fact-card">
      <div className="fact-emoji" aria-hidden="true">
        {fact.emoji}
      </div>
      <p className="score-chip" style={{ marginBottom: "0.5rem" }}>
        +{score} points!
      </p>
      <h3 className="script" style={{ fontSize: "1.9rem", margin: "0.25rem 0" }}>
        {fact.title}
      </h3>
      <p className="stage-hint" style={{ margin: "0 auto" }}>
        {fact.text}
      </p>
    </div>
  );
}
