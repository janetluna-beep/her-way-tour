import { useState } from "react";
import { MAX_STEP_SCORE } from "../../../data/content";

const FOLDS = ["left", "right", "top", "bottom"];
const FOLD_LABELS = {
  left: "⬅️ Fold left",
  right: "➡️ Fold right",
  top: "⬆️ Fold top",
  bottom: "⬇️ Fold bottom",
};

export default function WrapStep({ onComplete }) {
  const [folded, setFolded] = useState(() => new Set());
  const [tied, setTied] = useState(false);

  const allFolded = folded.size === FOLDS.length;

  const handleFold = (side) => {
    if (tied || folded.has(side)) return;
    setFolded((prev) => new Set(prev).add(side));
  };

  const handleTie = () => {
    if (!allFolded || tied) return;
    setTied(true);
    setTimeout(() => onComplete(MAX_STEP_SCORE), 900);
  };

  return (
    <>
      <div className="wrap-area" aria-hidden="true">
        <div className="leaf-base" />
        <div className="cheese-disc">{tied ? "🎀" : "kesong puti"}</div>
        {FOLDS.map((side) => (
          <div key={side} className={`flap ${side} ${folded.has(side) ? "folded" : ""}`} />
        ))}
        <div className={`wrap-string ${tied ? "tied" : ""}`}>🎀</div>
      </div>
      <div className="fold-buttons">
        {FOLDS.map((side) => (
          <button
            key={side}
            className="btn ghost"
            onClick={() => handleFold(side)}
            disabled={folded.has(side) || tied}
          >
            {FOLD_LABELS[side]}
          </button>
        ))}
      </div>
      <button className="btn alt" onClick={handleTie} disabled={!allFolded || tied}>
        {tied ? "🎁 Wrapped!" : "🎀 Tie it up!"}
      </button>
      <p className="kbd-hint">
        Fold all four sides of the banana leaf, then tie your parcel with string.
      </p>
    </>
  );
}
