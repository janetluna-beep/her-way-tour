import { useEffect, useRef, useState } from "react";
import { MAX_STEP_SCORE } from "../../../data/content";

const FILL_PER_CLICK = 8;
const DECAY_PER_TICK = 1.2;
const TICK_MS = 200;

export default function MilkStep({ onComplete }) {
  const [milk, setMilk] = useState(0);
  const [clicks, setClicks] = useState(0);
  const startRef = useRef(null);
  const doneRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setMilk((m) => (doneRef.current ? m : Math.max(0, m - DECAY_PER_TICK)));
    }, TICK_MS);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (milk >= 100 && !doneRef.current) {
      doneRef.current = true;
      const seconds = (performance.now() - startRef.current) / 1000;
      // Fast milking (under ~7s) earns the full bonus
      const speedBonus = Math.max(0, Math.round(MAX_STEP_SCORE / 2 - seconds * 10));
      const score = MAX_STEP_SCORE / 2 + Math.min(MAX_STEP_SCORE / 2, speedBonus);
      setTimeout(() => onComplete(score), 700);
    }
  }, [milk, onComplete]);

  const handleMilk = () => {
    if (doneRef.current) return;
    if (startRef.current === null) startRef.current = performance.now();
    setClicks((c) => c + 1);
    setMilk((m) => Math.min(100, m + FILL_PER_CLICK));
  };

  return (
    <>
      <div style={{ fontSize: "4rem" }} aria-hidden="true">
        🐃
      </div>
      <div className="pail" role="img" aria-label={`Milk pail ${Math.round(milk)}% full`}>
        <div className="pail-fill" style={{ height: `${milk}%` }} />
      </div>
      <p style={{ fontWeight: 800, margin: 0 }}>
        {Math.round(milk)}% full · {clicks} squeezes
      </p>
      <button className="btn alt" onClick={handleMilk} disabled={milk >= 100} autoFocus>
        🥛 Milk!
      </button>
      <p className="kbd-hint">
        Click fast — the milk settles if you stop! (Keyboard: focus the button and mash <kbd>Enter</kbd>.)
      </p>
    </>
  );
}
