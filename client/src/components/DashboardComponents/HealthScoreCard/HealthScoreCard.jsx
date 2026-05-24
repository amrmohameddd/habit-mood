import "./HealthScoreCard.css";
import ScoreRing from "../../GlobalComponents/ScoreRing/ScoreRing";

function HealthScoreCard({ averages = {}, trend = 0 }) {
  const score = Number(averages?.score) || 0;
  const trendText = `${trend >= 0 ? "+" : ""}${trend}%`;

  return (
    <div className="card h-100 w-100 p-3 p-lg-4 shadow-sm health-score-card border-0">
      <div className="row g-4 align-items-center h-100">
        <div className="col-12 col-md-auto text-center health-score-card__left">
          <p className="mb-3 health-score-card__ring-label">Overall Health</p>
          <ScoreRing
            score={score}
            variant="result"
            showState
            stateText={trendText}
            className="health-score-card__ring"
          />
        </div>

        <div className="col">
          <h3 className="mb-2 health-score-card__title">
            Health Vitality Score
          </h3>
          <p className="mb-3 health-score-card__desc">
            Your wellness score reflects your recent habits. Keep focusing on
            steady sleep, hydration, and daily activity to maintain consistent
            progress.
          </p>

          <div className="d-flex flex-wrap gap-2">
            <span className="badge rounded-pill px-3 py-2 health-score-card__pill health-score-card__pill--green">
              Excellent Consistency
            </span>
            <span className="badge rounded-pill px-3 py-2 health-score-card__pill health-score-card__pill--blue">
              Daily Hydration Focus
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HealthScoreCard;
