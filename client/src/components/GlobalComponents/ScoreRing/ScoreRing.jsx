import "./ScoreRing.css";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const getScoreClass = (score) => {
  if (score < 50) return "score-ring--low";
  if (score < 80) return "score-ring--medium";
  return "score-ring--high";
};

function ScoreRing({
  score = 0,
  variant = "card",
  showState = false,
  stateText = "",
  className = "",
}) {
  const safeScore = clamp(Number(score) || 0, 0, 100);
  const scoreClass = getScoreClass(safeScore);

  return (
    <div
      className={`score-ring score-ring--${variant} ${scoreClass} ${className}`.trim()}
      style={{ "--score": safeScore }}
    >
      <div className="score-ring__inner">
        <div>
          <div className="score-ring__value">{safeScore}</div>
          {showState ? (
            <div className="score-ring__state">{stateText}</div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default ScoreRing;
