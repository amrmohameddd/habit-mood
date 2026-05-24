import {
  BsMoonStars,
  BsDroplet,
  BsPersonWalking,
  BsEmojiSmile,
  BsCheckCircleFill,
} from "react-icons/bs";
import { FiCoffee } from "react-icons/fi";
import ScoreRing from "../../GlobalComponents/ScoreRing/ScoreRing";
import "./AnalysisCard.css";

const moodLabels = {
  very_bad: "Very Bad",
  bad: "Bad",
  neutral: "Neutral",
  good: "Good",
  excellent: "Excellent",
};

const foodLabels = {
  healthy: "Healthy",
  average: "Average",
  unhealthy: "Unhealthy",
};

function AnalysisCard({ record }) {
  const score = Number(record.score) || 0;
  const date = new Date(record.createdAt);
  const dateStr = date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
  const timeStr = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const advice = Array.isArray(record.advice) ? record.advice : [];

  return (
    <div className="analysis-card">
      <div className="analysis-card__content">
        {/* Left Section */}
        <div className="analysis-card__left">
          <div className="analysis-card__meta">
            <p className="analysis-card__meta-label">DATE & TIME</p>
            <p className="analysis-card__date">{dateStr}</p>
            <p className="analysis-card__time">{timeStr}</p>
          </div>

          <div className="analysis-card__score">
            <p className="analysis-card__score-label">HEALTH SCORE</p>
            <ScoreRing score={score} variant="card" />
          </div>
        </div>

        {/* Right Section */}
        <div className="analysis-card__right">
          <div className="analysis-card__metrics">
            <div className="analysis-metric-item">
              <span className="analysis-metric-icon">
                <BsMoonStars />
              </span>
              <div className="analysis-metric-text">
                <p className="analysis-metric-label">Sleep</p>
                <p className="analysis-metric-value">
                  {record.sleepHours} hours
                </p>
              </div>
            </div>

            <div className="analysis-metric-item">
              <span className="analysis-metric-icon">
                <BsDroplet />
              </span>
              <div className="analysis-metric-text">
                <p className="analysis-metric-label">Water</p>
                <p className="analysis-metric-value">
                  {record.waterIntake} Liters
                </p>
              </div>
            </div>

            <div className="analysis-metric-item">
              <span className="analysis-metric-icon">
                <BsPersonWalking />
              </span>
              <div className="analysis-metric-text">
                <p className="analysis-metric-label">Steps</p>
                <p className="analysis-metric-value">
                  {record.steps.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="analysis-metric-item">
              <span className="analysis-metric-icon">
                <BsEmojiSmile />
              </span>
              <div className="analysis-metric-text">
                <p className="analysis-metric-label">Mood</p>
                <p className="analysis-metric-value">
                  {moodLabels[record.mood]}
                </p>
              </div>
            </div>

            <div className="analysis-metric-item">
              <span className="analysis-metric-icon">
                <FiCoffee />
              </span>
              <div className="analysis-metric-text">
                <p className="analysis-metric-label">Food</p>
                <p className="analysis-metric-value">
                  {foodLabels[record.foodQuality]}
                </p>
              </div>
            </div>
          </div>

          {/* AI Analysis */}
          <div className="analysis-card__section">
            <div className="analysis-card__section-header">
              <BsCheckCircleFill size={16} />
              <h3 className="analysis-card__section-title">AI Analysis</h3>
            </div>
            <p className="analysis-card__analysis-text">{record.analysis}</p>
          </div>

          {/* Personalized Advice */}
          <div className="analysis-card__section">
            <h3 className="analysis-card__advice-title">Personalized Advice</h3>
            <ul className="analysis-card__advice-list">
              {advice.length > 0 ? (
                advice.map((tip, index) => (
                  <li
                    key={`${index}-${tip}`}
                    className="analysis-card__advice-item"
                  >
                    <span className="analysis-card__advice-icon">✓</span>
                    <span>{tip}</span>
                  </li>
                ))
              ) : (
                <li className="analysis-card__advice-item">
                  <span className="analysis-card__advice-icon">•</span>
                  <span>No specific recommendations for this analysis.</span>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalysisCard;
