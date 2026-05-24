import { FiCheck } from "react-icons/fi";
import { Link } from "react-router-dom";
import "./ResultHistory.css";

function ResultHistory({ history = [] }) {
  const items = history || [];

  return (
    <div className="card h-100 w-100 p-4 shadow-sm border-0 result-history-card">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0 fw-normal">Result History</h5>
        <Link to="/analysis-history" className="result-history-card__link">
          View All
        </Link>
      </div>

      <div className="d-flex flex-column gap-3">
        {items.length ? (
          items.map((h) => (
            <div
              key={h._id}
              className="d-flex align-items-center justify-content-between result-history-card__item"
            >
              <div className="d-flex align-items-center gap-3">
                <div className="result-history-card__icon">
                  <FiCheck />
                </div>
                <div>
                  <div className="fw-semibold result-history-card__title">
                    Weekly Review
                  </div>
                  <div className="result-history-card__date">
                    {new Date(h.createdAt).toLocaleDateString(undefined, {
                      month: "short",
                      day: "2-digit",
                      year: "numeric",
                    })}
                  </div>
                </div>
              </div>

              <div className="result-history-card__score">{h.score}</div>
            </div>
          ))
        ) : (
          <div className="text-center py-4 text-muted small">
            No history available.
          </div>
        )}
      </div>
    </div>
  );
}

export default ResultHistory;
