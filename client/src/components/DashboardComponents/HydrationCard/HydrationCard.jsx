import { FiDroplet } from "react-icons/fi";
import "./HydrationCard.css";

function HydrationCard({ averages = {} }) {
  const water = parseFloat(averages?.water || 0);
  const goal = 3.0;
  const pct = Math.min(100, Math.round((water / goal) * 100));
  const remaining = Math.max(0, (goal - water).toFixed(1));

  return (
    <div className="card h-100 w-100 p-4 shadow-sm border-0 hydration-card">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center gap-2">
          <div className="hydration-card__icon">
            <FiDroplet />
          </div>
          <h5 className="mb-0 fw-600">Hydration</h5>
        </div>
        <span className="hydration-card__metric">
          {water.toFixed(1)}L / {goal}L
        </span>
      </div>

      {/* Content */}
      <div className="d-flex gap-4 h-100 align-items-stretch">
        {/* Left: Percentage */}
        <div className="hydration-card__percentage">
          <div className="hydration-card__percent-value">{pct}%</div>
        </div>

        {/* Right: Progress Bar + Message */}
        <div className="d-flex flex-column flex-grow-1">
          <div
            className="hydration-card__progress"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <div
              className="hydration-card__progress-bar"
              style={{ width: `${pct}%` }}
            ></div>
          </div>
          <p className="hydration-card__message">
            You're {remaining}L away from your goal today. Stay hydrated!
          </p>
        </div>
      </div>
    </div>
  );
}

export default HydrationCard;
