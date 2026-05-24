import { BsStars } from "react-icons/bs";
import "./AIInsightsCard.css";

function AIInsightsCard({ ai = {} }) {
  return (
    <div className="card h-100 w-100 p-4 shadow-sm border-0 ai-insights-card">
      {/* Header with Icon */}
      <div className="d-flex align-items-center gap-2 mb-3">
        <div className="ai-insights-card__icon">
          <BsStars />
        </div>
        <h5 className="mb-0 text-white">AI Insights</h5>
      </div>

      {/* Insight Text */}
      <p className="text-white mb-4 ai-insights-card__text">
        {ai?.insight || "No insights available."}
      </p>

      {/* Recommendation Box */}
      {ai?.recommendation && (
        <div className="ai-insights-card__recommendation">
          <h6 className="mb-2">Recommended Action</h6>
          <p className="mb-0">{ai.recommendation}</p>
        </div>
      )}
    </div>
  );
}

export default AIInsightsCard;
