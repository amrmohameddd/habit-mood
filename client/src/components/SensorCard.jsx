import "./SensorCard.css";
import { FiAlertCircle, FiCheckCircle, FiAlertTriangle } from "react-icons/fi";

function SensorCard({ icon: Icon, label, value, unit = "", status = "normal" }) {
  const getStatusIcon = () => {
    switch (status) {
      case "error":
        return <FiAlertCircle className="sensor-card__status-icon sensor-card__status-icon--error" />;
      case "warning":
        return <FiAlertTriangle className="sensor-card__status-icon sensor-card__status-icon--warning" />;
      default:
        return <FiCheckCircle className="sensor-card__status-icon sensor-card__status-icon--normal" />;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case "error":
        return "sensor-card--error";
      case "warning":
        return "sensor-card--warning";
      default:
        return "sensor-card--normal";
    }
  };

  return (
    <div className={`card sensor-card ${getStatusColor()} h-100 w-100 p-3 p-lg-4 shadow-sm border-0`}>
      <div className="sensor-card__content">
        <div className="sensor-card__header d-flex align-items-center justify-content-between mb-3">
          <p className="sensor-card__label mb-0">{label}</p>
          {getStatusIcon()}
        </div>

        <div className="sensor-card__main d-flex align-items-baseline gap-2 mb-3">
          <div className="sensor-card__icon">
            <Icon size={32} />
          </div>
          <div className="sensor-card__value-wrapper">
            <p className="sensor-card__value mb-0">{value}</p>
            {unit && <p className="sensor-card__unit mb-0">{unit}</p>}
          </div>
        </div>

        <div className="sensor-card__status-text">
          <small className={`sensor-card__status-label sensor-card__status-label--${status}`}>
            {status === "error" && "⚠️ Error: Check connection"}
            {status === "warning" && "⚠️ Warning: Value out of range"}
            {status === "normal" && "✓ Normal"}
          </small>
        </div>
      </div>
    </div>
  );
}

export default SensorCard;
