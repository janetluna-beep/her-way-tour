import { useEffect, useRef, useState } from "react";
import { MAX_STEP_SCORE } from "../../../data/content";

const START_TEMP = 25;
const BOIL_TEMP = 92;
const ZONE_MIN = 68;
const ZONE_MAX = 78;
const RATE_PER_TICK = 1.1; // °C per 100ms
const TICK_MS = 100;

export default function HeatStep({ onComplete }) {
  const [temp, setTemp] = useState(START_TEMP);
  const [attempts, setAttempts] = useState(0);
  const [scorched, setScorched] = useState(false);
  const doneRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTemp((t) => (doneRef.current ? t : t + RATE_PER_TICK));
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [attempts]);

  useEffect(() => {
    if (temp >= BOIL_TEMP && !doneRef.current) {
      // Scorched! Reset with a penalty attempt.
      setScorched(true);
      setAttempts((a) => a + 1);
      setTemp(START_TEMP);
    }
  }, [temp]);

  const pct = Math.min(100, ((temp - START_TEMP) / (BOIL_TEMP - START_TEMP)) * 100);
  const zoneLeft = ((ZONE_MIN - START_TEMP) / (BOIL_TEMP - START_TEMP)) * 100;
  const zoneWidth = ((ZONE_MAX - ZONE_MIN) / (BOIL_TEMP - START_TEMP)) * 100;
  const canRemove = temp >= ZONE_MIN - 6;

  const handleRemove = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    const center = (ZONE_MIN + ZONE_MAX) / 2;
    const inZone = temp >= ZONE_MIN && temp <= ZONE_MAX;
    const distance = Math.abs(temp - center);
    // Perfect center = full score; edge of zone = 60%; outside = small pity points
    let score = inZone
      ? Math.round(MAX_STEP_SCORE * (1 - (distance / (ZONE_MAX - ZONE_MIN)) * 0.8))
      : Math.round(MAX_STEP_SCORE * 0.2);
    score = Math.max(20, score - attempts * 30);
    setTimeout(() => onComplete(score), 400);
  };

  return (
    <>
      <div className="step-emoji" aria-hidden="true">
        🍲
      </div>
      <p className="thermo-readout" aria-live="polite">
        {Math.round(temp)}°C
      </p>
      <div className="thermo" role="img" aria-label={`Milk temperature ${Math.round(temp)} degrees`}>
        <div className="thermo-zone" style={{ left: `${zoneLeft}%`, width: `${zoneWidth}%` }} />
        <div className="thermo-fill" style={{ width: `${pct}%`, opacity: 0.55 }} />
      </div>
      {scorched && (
        <p style={{ color: "var(--danger)", fontWeight: 700, margin: 0 }}>
          😱 It boiled over! Fresh batch — watch it closely this time.
        </p>
      )}
      <button className="btn alt tap-btn" onClick={handleRemove} disabled={!canRemove}>
        🔥 Remove from heat!
      </button>
      <p className="kbd-hint">
        The button wakes up near the green zone. Too early = raw, too late = scorched!
      </p>
    </>
  );
}
