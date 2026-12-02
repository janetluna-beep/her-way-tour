import { useState } from "react";
import { QUIZ } from "../data/content";

const POINTS_PER_QUESTION = 40;

export default function Quiz({ onComplete }) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);

  const question = QUIZ[index];
  const isLast = index === QUIZ.length - 1;

  const handlePick = (i) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === question.answer) setScore((s) => s + POINTS_PER_QUESTION);
  };

  const handleNext = () => {
    if (isLast) {
      onComplete(score);
    } else {
      setIndex((i) => i + 1);
      setPicked(null);
    }
  };

  return (
    <div className="game-stage">
      <span className="sticker">
        Question {index + 1} of {QUIZ.length}
      </span>
      <h3 className="stage-title script" style={{ fontSize: "1.8rem" }}>
        {question.q}
      </h3>
      <div className="quiz-options">
        {question.options.map((option, i) => {
          let cls = "quiz-option";
          if (picked !== null) {
            if (i === question.answer) cls += " correct";
            else if (i === picked) cls += " wrong";
          }
          return (
            <button
              key={option}
              className={cls}
              onClick={() => handlePick(i)}
              disabled={picked !== null}
            >
              {option}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <>
          <p style={{ fontWeight: 800, margin: 0 }}>
            {picked === question.answer ? "✅ Correct! +40 points" : "❌ Not quite — good to know!"}
          </p>
          <button className="btn" onClick={handleNext} autoFocus>
            {isLast ? "Finish quiz →" : "Next question →"}
          </button>
        </>
      )}
    </div>
  );
}
