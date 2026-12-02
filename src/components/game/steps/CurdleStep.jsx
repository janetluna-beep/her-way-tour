import { useEffect, useMemo, useRef, useState } from "react";
import { MAX_STEP_SCORE } from "../../../data/content";

const TICK_MS = 16;

export default function CurdleStep({ onComplete }) {
  const [pos, setPos] = useState(0);
  const [done, setDone] = useState(false);
  const dirRef = useRef(1);
  const doneRef = useRef(false);

  const target = useMemo(() => {
    const start = 15 + Math.random() * 50; // % start of zone
    return { start, width: 18 };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setPos((p) => {
        if (doneRef.current) return p;
        let next = p + dirRef.current * 1.6;
        if (next >= 100) {
          next = 100;
          dirRef.current = -1;
        } else if (next <= 0) {
          next = 0;
          dirRef.current = 1;
        }
        return next;
      });
    }, TICK_MS);
    return () => clearInterval(timer);
  }, []);

  const handleAdd = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    setDone(true);
    const center = target.start + target.width / 2;
    const distance = Math.abs(pos - center);
    const inZone = pos >= target.start && pos <= target.start + target.width;
    const score = inZone
      ? Math.round(MAX_STEP_SCORE * (1 - (distance / (target.width / 2)) * 0.5))
      : Math.max(20, Math.round(MAX_STEP_SCORE * 0.25 - distance));
    setTimeout(() => onComplete(score), 600);
  };

  return (
    <>
      <div style={{ fontSize: "4rem" }} aria-hidden="true">
        {done ? "🧀" : "🥛"}
      </div>
      <div className="timing-bar" role="img" aria-label="Timing bar">
        <div
          className="timing-target"
          style={{ left: `${target.start}%`, width: `${target.width}%` }}
        />
        <div className="timing-marker" style={{ left: `calc(${pos}% - 4px)` }} />
      </div>
      <button className="btn alt" onClick={handleAdd} disabled={done} autoFocus>
        🍶 Add Vinegar!
      </button>
      <p className="kbd-hint">
        {done
          ? "It's curdling! Look at those curds forming…"
          : "The marker bounces back and forth — strike inside the green zone."}
      </p>
    </>
  );
}
