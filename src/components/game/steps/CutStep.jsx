import { useRef, useState } from "react";
import { MAX_STEP_SCORE } from "../../../data/content";

const CURD_COUNT = 24;

export default function CutStep({ onComplete }) {
  const [cutSet, setCutSet] = useState(() => new Set());
  const [drained, setDrained] = useState(false);
  const startRef = useRef(null);
  const doneRef = useRef(false);

  const allCut = cutSet.size === CURD_COUNT;

  const handleCut = (i) => {
    if (drained || cutSet.has(i)) return;
    if (startRef.current === null) startRef.current = performance.now();
    setCutSet((prev) => new Set(prev).add(i));
  };

  const handleDrain = () => {
    if (doneRef.current || !allCut) return;
    doneRef.current = true;
    setDrained(true);
    const seconds = (performance.now() - (startRef.current ?? performance.now())) / 1000;
    const speedBonus = Math.max(0, Math.round(MAX_STEP_SCORE / 2 - seconds * 8));
    const score = MAX_STEP_SCORE / 2 + Math.min(MAX_STEP_SCORE / 2, speedBonus);
    setTimeout(() => onComplete(score), 700);
  };

  return (
    <>
      <div className="curd-grid">
        {Array.from({ length: CURD_COUNT }, (_, i) => (
          <button
            key={i}
            className={`curd ${cutSet.has(i) ? "cut" : ""}`}
            onClick={() => handleCut(i)}
            disabled={drained}
            aria-label={cutSet.has(i) ? `Curd ${i + 1}, cut` : `Cut curd ${i + 1}`}
          >
            {cutSet.has(i) ? "◪◩" : "◼"}
          </button>
        ))}
      </div>
      <p style={{ fontWeight: 800, margin: 0 }}>
        {cutSet.size} / {CURD_COUNT} curds cut
      </p>
      <button className="btn alt" onClick={handleDrain} disabled={!allCut || drained}>
        {drained ? "💧 Draining…" : "💧 Drain the whey!"}
      </button>
      <p className="kbd-hint">
        Cut every curd with your knife (click!), then drain off the liquid whey.
      </p>
    </>
  );
}
