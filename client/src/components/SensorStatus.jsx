import "./SensorStatus.css";
import { FiWifiOff, FiWifi, FiClock } from "react-icons/fi";

function SensorStatus({ connected = false, lastUpdate = null }) {
  const getMinutesAgo = (date) => {
    if (!date) return "Never";
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins === 0) return "Just now";
    if (diffMins === 1) return "1 minute ago";
    if (diffMins < 60) return `${diffMins} minutes ago`;

    const diffHours = Math.floor(diffMins / 60);
    if (diffHours === 1) return "1 hour ago";
    return `${diffHours} hours ago`;
  };

  return (
    <div className={`sensor-status card p-3 p-lg-4 shadow-sm border-0 ${connected ? "sensor-status--connected" : "sensor-status--disconnected"}`}>
      <div className="sensor-status__content d-flex align-items-center gap-3">
        <div className="sensor-status__icon-wrapper">
          {connected ? (
            <FiWifi className="sensor-status__icon sensor-status__icon--connected" size={28} />
          ) : (
            <FiWifiOff className="sensor-status__icon sensor-status__icon--disconnected" size={28} />
          )}
        </div>

        <div className="sensor-status__info flex-grow-1">
          <p className="sensor-status__title mb-1">
            ESP32 Sensor {connected ? "Connected" : "Disconnected"}
          </p>
          <div className="sensor-status__meta d-flex align-items-center gap-2">
            <FiClock size={16} className="sensor-status__clock-icon" />
            <small className="sensor-status__time">
              Last updated: {getMinutesAgo(lastUpdate)}
            </small>
          </div>
        </div>

        <div className="sensor-status__indicator">
          <span className={`sensor-status__dot ${connected ? "sensor-status__dot--active" : "sensor-status__dot--inactive"}`} />
        </div>
      </div>
    </div>
  );
}

export default SensorStatus;
