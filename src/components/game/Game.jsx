import { useMemo, useState } from "react";
import { STEPS, MAX_STEP_SCORE, MAX_QUIZ_SCORE } from "../../data/content";
import ProgressBar from "./ProgressBar";
import FunFactCard from "./FunFactCard";
import Confetti from "../Confetti";
import MilkStep from "./steps/MilkStep";
import HeatStep from "./steps/HeatStep";
import CurdleStep from "./steps/CurdleStep";
import CutStep from "./steps/CutStep";
import WrapStep from "./steps/WrapStep";
import Quiz from "../Quiz";
import Certificate from "../Certificate";

const STEP_COMPONENTS = {
  milk: MilkStep,
  heat: HeatStep,
  curdle: CurdleStep,
  cut: CutStep,
  wrap: WrapStep,
};

// phases: intro → playing → fact → results → quiz → certificate
export default function Game() {
  const [phase, setPhase] = useState("intro");
  const [stepIndex, setStepIndex] = useState(0);
  const [scores, setScores] = useState([]);
  const [quizScore, setQuizScore] = useState(0);

  const gameScore = useMemo(() => scores.reduce((a, b) => a + b, 0), [scores]);
  const totalScore = gameScore + quizScore;
  const maxTotal = STEPS.length * MAX_STEP_SCORE + MAX_QUIZ_SCORE;

  const handleStepComplete = (score) => {
    setScores((prev) => [...prev, score]);
    setPhase("fact");
  };

  const handleFactNext = () => {
    if (stepIndex + 1 < STEPS.length) {
      setStepIndex((i) => i + 1);
      setPhase("playing");
    } else {
      setPhase("results");
    }
  };

  const handleQuizComplete = (score) => {
    setQuizScore(score);
    setPhase("certificate");
  };

  const restart = () => {
    setPhase("intro");
    setStepIndex(0);
    setScores([]);
    setQuizScore(0);
  };

  const stars =
    totalScore >= maxTotal * 0.8 ? 3 : totalScore >= maxTotal * 0.55 ? 2 : 1;

  const step = STEPS[stepIndex];
  const StepComponent = step ? STEP_COMPONENTS[step.id] : null;

  return (
    <section className="game-shell" id="play" aria-labelledby="play-title">
      <div className="section">
        <h2 className="section-title" id="play-title">
          🧀 Kesong Puti Master
        </h2>
        <p className="section-sub">
          Learn how kesong puti is made by making it yourself — five playful
          steps, fun facts along the way, and a certificate at the end.
        </p>

        <div className="card" style={{ maxWidth: "52rem", margin: "0 auto" }}>
          {(phase === "playing" || phase === "fact") && (
            <ProgressBar
              steps={STEPS}
              current={stepIndex}
              done={phase === "fact" ? stepIndex + 1 : stepIndex}
            />
          )}

          <div style={{ textAlign: "right", marginBottom: "0.5rem" }}>
            {phase !== "intro" && (
              <span className="score-chip" aria-live="polite">
                ⭐ Score: {totalScore}
              </span>
            )}
          </div>

          {phase === "intro" && (
            <div className="game-stage">
              <div style={{ fontSize: "4rem" }} aria-hidden="true">
                🐃 → 🧀
              </div>
              <h3 className="stage-title script">From carabao to cheese!</h3>
              <p className="stage-hint">
                Milk a carabao, heat the milk just right, curdle it, cut the
                curds, and wrap your cheese in banana leaves. Earn up to{" "}
                {maxTotal} points!
              </p>
              <button className="btn alt" onClick={() => setPhase("playing")} autoFocus>
                ▶ Start Cooking
              </button>
              <p className="kbd-hint">
                Tip: everything is playable with a mouse, touch, or <kbd>Tab</kbd> + <kbd>Enter</kbd>.
              </p>
            </div>
          )}

          {phase === "playing" && StepComponent && (
            <div className="game-stage">
              <span className="sticker">
                Step {stepIndex + 1} of {STEPS.length}
              </span>
              <h3 className="stage-title script">{step.title}</h3>
              <p className="stage-hint">{step.hint}</p>
              <StepComponent onComplete={handleStepComplete} />
            </div>
          )}

          {phase === "fact" && (
            <div className="game-stage">
              <FunFactCard fact={step.fact} score={scores[scores.length - 1]} />
              <button className="btn" onClick={handleFactNext} autoFocus>
                {stepIndex + 1 < STEPS.length ? "Next step →" : "See my cheese! →"}
              </button>
            </div>
          )}

          {phase === "results" && (
            <div className="game-stage">
              <Confetti />
              <div style={{ fontSize: "4.5rem" }} aria-hidden="true">
                🧀
              </div>
              <h3 className="stage-title script">Your kesong puti is ready!</h3>
              <p className="result-stars" aria-label={`${stars} out of 3 stars so far`}>
                {"★".repeat(stars)}
                {"☆".repeat(3 - stars)}
              </p>
              <p className="stage-hint">
                Cheesemaking score: <strong>{gameScore}</strong> / {STEPS.length * MAX_STEP_SCORE}.
                Take the 5-question quiz to earn up to {MAX_QUIZ_SCORE} bonus points!
              </p>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
                <button className="btn alt" onClick={() => setPhase("quiz")} autoFocus>
                  📝 Take the quiz
                </button>
                <button className="btn ghost" onClick={() => setPhase("certificate")}>
                  Skip to certificate
                </button>
              </div>
            </div>
          )}

          {phase === "quiz" && <Quiz onComplete={handleQuizComplete} />}

          {phase === "certificate" && (
            <div className="game-stage">
              <Confetti />
              <Certificate totalScore={totalScore} maxTotal={maxTotal} stars={stars} />
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
                <button className="btn ghost" onClick={restart}>
                  ↺ Play again
                </button>
                <a className="btn alt" href="#package">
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
