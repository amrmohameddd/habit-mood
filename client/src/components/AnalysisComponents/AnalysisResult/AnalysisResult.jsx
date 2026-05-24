import {
  BsArrowUpRightCircle,
  BsCheckCircleFill,
  BsEmojiSmile,
  BsLightbulb,
  BsShieldCheck,
  BsStars,
} from "react-icons/bs";
import Loader from "../../GlobalComponents/Loader/Loader";
import ScoreRing from "../../GlobalComponents/ScoreRing/ScoreRing";
import "./AnalysisResult.css";

const scoreMeta = [
  { min: 80, label: "Excellent" },
  { min: 65, label: "Strong" },
  { min: 50, label: "Good" },
  { min: 35, label: "Fair" },
  { min: 0, label: "Needs Attention" },
];

const getScoreMeta = (score = 0) =>
  scoreMeta.find((item) => score >= item.min) ||
  scoreMeta[scoreMeta.length - 1];

function AnalysisResult({ record, loading, error }) {
  if (loading) {
    return (
      <section className="analysis-result-card analysis-result-card--loading">
        <Loader
          message="Analyzing your day..."
          fullScreen={false}
          size="3.5rem"
        />
      </section>
    );
  }

  if (!record) {
    return (
      <section className="analysis-result-card analysis-result-card--empty">
        <div className="analysis-result-card__empty-state w-100 text-center text-muted">
          {error ? (
            <div className="alert alert-danger text-start mb-4">{error}</div>
          ) : null}
          <div className="analysis-result-card__empty-icon mx-auto mb-3">
            <BsStars size={18} />
          </div>
          <h2 className="h4 text-dark mb-2">Your analysis will appear here</h2>
          <p className="mb-0">
            Fill the form on the left, then press Analyze Performance to get a
            personalized result from the server.
          </p>
        </div>
      </section>
    );
  }

  const score = Number(record.score) || 0;
  const scoreLabel = getScoreMeta(score);
  const advice = Array.isArray(record.advice) ? record.advice : [];

  return (
    <section className="analysis-result-card">
      {/* =================== Analysis Header =================== */}
      <div className="analysis-result-card__header">
        <div className="d-flex align-items-center gap-3">
          <span className="analysis-result-card__icon">
            <BsCheckCircleFill size={16} />
          </span>
          <div>
            <h2 className="analysis-result-card__title mb-1">
              Analysis Results
            </h2>
            <p className="analysis-result-card__subtitle mb-0">
              Backend-generated wellness feedback and next-step advice.
            </p>
          </div>
        </div>

        <span className="badge rounded-pill text-bg-success px-3 py-2">
          UPDATED NOW
        </span>
      </div>

      <div className="analysis-result-card__body">
        {error ? <div className="alert alert-danger mb-4">{error}</div> : null}
        {/* =================== Analysis Score & AI Interpretation =================== */}
        <div className="row g-4 align-items-stretch">
          {/* --------------- Score Card ------------------ */}
          <div className="col-lg-5">
            <div className="analysis-score-card h-100 text-center">
              <p className="analysis-score-card__label mb-4">
                Overall Health Score
              </p>

              <ScoreRing
                score={score}
                variant="result"
                showState
                stateText={scoreLabel.label.toUpperCase()}
                className="mb-4"
              />

              <div className="d-flex justify-content-center align-items-center gap-2 text-muted">
                <BsArrowUpRightCircle />
                <span>{new Date(record.createdAt).toLocaleString()}</span>
              </div>
            </div>
          </div>
          {/* ----------------- Interpretation Card ------------------ */}
          <div className="col-lg-7">
            <div className="h-100">
              <div className="d-flex align-items-center gap-2 mb-3">
                <BsEmojiSmile className="analysis-result-card__lead-icon" />
                <h3 className="h4 mb-0">AI Interpretation</h3>
              </div>

              <p className="lead text-body-secondary mb-0">{record.analysis}</p>
            </div>
          </div>
        </div>
        {/* ======================== Personalized Wellness Roadmap =================== */}
        <div className="mt-5">
          {/* ------------------- Roadmap Header ------------------ */}
          <div className="d-flex align-items-center gap-2 mb-3">
            <BsLightbulb className="analysis-result-card__roadmap-icon" />
            <h3 className="analysis-result-card__roadmap-title mb-0">
              Personalized Wellness Roadmap
            </h3>
          </div>
          {/* --------------- Roadmap Advice List ------------------  */}
          <div className="vstack gap-3">
            {advice.length > 0 ? (
              advice.map((tip, index) => (
                <div
                  key={`${index}-${tip}`}
                  className="analysis-roadmap-item d-flex gap-3"
                >
                  <span className="analysis-roadmap-item__icon bg-success-subtle text-success">
                    <BsShieldCheck />
                  </span>
                  <div>
                    <p className="fw-semibold mb-1">{tip}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="analysis-roadmap-item d-flex gap-3">
                <span className="analysis-roadmap-item__icon bg-primary-subtle text-primary">
                  <BsShieldCheck />
                </span>
                <p className="mb-0 text-muted">
                  No extra recommendations were returned for this analysis.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AnalysisResult;
