import { useEffect, useMemo, useRef, useState } from "react";
import { STEPS, MAX_STEP_SCORE } from "../../data/content";
import ProgressBar from "./ProgressBar";
import FunFactCard from "./FunFactCard";
import Confetti from "../Confetti";
import MilkStep from "./steps/MilkStep";
import HeatStep from "./steps/HeatStep";
import CurdleStep from "./steps/CurdleStep";
import CutStep from "./steps/CutStep";
import WrapStep from "./steps/WrapStep";
import Certificate from "../Certificate";
import plate from "../../assets/img/kesong-plate.jpg";
import wrapped from "../../assets/img/kesong-wrapped.jpg";

const STEP_COMPONENTS = {
  milk: MilkStep,
  heat: HeatStep,
  curdle: CurdleStep,
  cut: CutStep,
  wrap: WrapStep,
};

const FACT_IMAGES = { cut: plate, wrap: wrapped };
const MAX_TOTAL = STEPS.length * MAX_STEP_SCORE;

// phases: intro → playing ⇄ fact → certificate
export default function Game() {
  const [phase, setPhase] = useState("intro");
  const [stepIndex, setStepIndex] = useState(0);
  const [scores, setScores] = useState([]);
  const cardRef = useRef(null);
  const isFirstRender = useRef(true);

  const totalScore = useMemo(() => scores.reduce((a, b) => a + b, 0), [scores]);
  const stars = totalScore >= MAX_TOTAL * 0.8 ? 3 : totalScore >= MAX_TOTAL * 0.55 ? 2 : 1;

  // keep the active step in view on small screens when the stage changes height
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    cardRef.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  }, [phase, stepIndex]);

  const handleStepComplete = (score) => {
    setScores((prev) => [...prev, score]);
    setPhase("fact");
  };

  const handleFactNext = () => {
    if (stepIndex + 1 < STEPS.length) {
      setStepIndex((i) => i + 1);
      setPhase("playing");
    } else {
      setPhase("certificate");
    }
  };

  const restart = () => {
    setPhase("intro");
    setStepIndex(0);
    setScores([]);
  };

  const step = STEPS[stepIndex];
  const StepComponent = STEP_COMPONENTS[step.id];

  return (
    <section className="game-shell" id="play" aria-labelledby="play-title">
      <div className="section">
        <h2 className="section-title" id="play-title">
          Kesong Puti Master
        </h2>
        <p className="section-sub">
          Make kesong puti in five quick steps. Finish them all to earn your
          certificate!
        </p>

        <div className="card game-card" ref={cardRef}>
          {(phase === "playing" || phase === "fact") && (
            <div className="game-top">
              <ProgressBar
                steps={STEPS}
                current={stepIndex}
                done={phase === "fact" ? stepIndex + 1 : stepIndex}
              />
              <span className="score-chip" aria-live="polite">
                ⭐ {totalScore}
              </span>
            </div>
          )}

          {phase === "intro" && (
            <div className="game-stage">
              <img className="step-photo" src={wrapped} alt="Kesong puti wrapped in banana leaves" />
              <h3 className="stage-title">From carabao to cheese!</h3>
              <p className="stage-hint">
                Milk the carabao, heat the milk just right, curdle it, cut the
                curds, and wrap your cheese in banana leaves.
              </p>
              <button className="btn alt tap-btn" onClick={() => setPhase("playing")}>
                ▶ Start
              </button>
            </div>
          )}

          {phase === "playing" && (
            <div className="game-stage">
              <span className="sticker">
                Step {stepIndex + 1} of {STEPS.length}
              </span>
              <h3 className="stage-title">{step.title}</h3>
              <p className="stage-hint">{step.hint}</p>
              <StepComponent key={step.id} onComplete={handleStepComplete} />
            </div>
          )}

          {phase === "fact" && (
            <div className="game-stage">
              <FunFactCard
                fact={step.fact}
                score={scores[scores.length - 1]}
                image={FACT_IMAGES[step.id]}
              />
              <button className="btn tap-btn" onClick={handleFactNext}>
                {stepIndex + 1 < STEPS.length ? "Next step →" : "Get my certificate 🏅"}
              </button>
            </div>
          )}

          {phase === "certificate" && (
            <div className="game-stage">
              <Confetti />
              <img className="step-photo" src={plate} alt="Sliced kesong puti on a plate" />
              <h3 className="stage-title">Your kesong puti is ready!</h3>
              <p
                className="result-stars"
                role="img"
                aria-label={`${stars} out of 3 stars`}
              >
                {"★".repeat(stars)}
                {"☆".repeat(3 - stars)}
              </p>
              <p className="stage-hint">
                You scored <strong>{totalScore}</strong> out of {MAX_TOTAL}.
              </p>
              <Certificate totalScore={totalScore} maxTotal={MAX_TOTAL} stars={stars} />
              <div className="stack">
                <button className="btn ghost block" onClick={restart}>
                  ↺ Play again
                </button>
                <a className="btn sunset block" href="#package">
                  🎒 Do it for real — see the tour
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
