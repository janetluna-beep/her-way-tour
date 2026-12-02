const STEP_ICONS = ["🐃", "🌡️", "🍶", "🔪", "🍃"];

export default function ProgressBar({ steps, current, done }) {
  return (
    <div className="progress-track" role="list" aria-label="Game progress">
      {steps.map((step, i) => {
        const state = i < done ? "done" : i === current ? "current" : "";
        return (
          <span key={step.id} style={{ display: "contents" }}>
            {i > 0 && <span className="progress-link" aria-hidden="true" />}
            <span
              className={`progress-step ${state}`}
              role="listitem"
              aria-current={i === current ? "step" : undefined}
              title={step.title}
              aria-label={`Step ${i + 1}: ${step.title}${i < done ? " (done)" : ""}`}
            >
              {i < done ? "✓" : STEP_ICONS[i]}
            </span>
          </span>
        );
      })}
    </div>
  );
}
