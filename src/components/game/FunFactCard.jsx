export default function FunFactCard({ fact, score, image }) {
  return (
    <div className="fact-card">
      {image ? (
        <img className="step-photo" src={image} alt="" />
      ) : (
        <div className="step-emoji" aria-hidden="true">
          {fact.emoji}
        </div>
      )}
      <p className="score-chip">+{score} points!</p>
      <h3 className="stage-title">{fact.title}</h3>
      <p className="stage-hint">{fact.text}</p>
    </div>
  );
}
