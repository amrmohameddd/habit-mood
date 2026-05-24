import "./SensorDashboard.css";
import { useSensorData } from "../hooks";
import Loader from "../components/GlobalComponents/Loader/Loader";
import SensorCard from "../components/SensorCard";
import SensorStatus from "../components/SensorStatus";
import SensorChart from "../components/SensorChart";
import {
  FiThermometer,
  FiActivity,
  FiDroplet,
  FiNavigation,
} from "react-icons/fi";

function SensorDashboard() {
  const { data, history, loading, error, lastUpdate, refetch } = useSensorData(5000);

  const safeHistory = Array.isArray(history) ? history : [];

  const getSensorStatus = (value, min, max) => {
    if (value === null || value === undefined) return "error";
    if (value < min || value > max) return "warning";
    return "normal";
  };

  if (loading && !data) {
    return <Loader message="Loading sensor data..." />;
  }

  if (error && !data) {
    return (
      <div className="sensor-dashboard-page container-fluid py-5 px-3 px-lg-4">
        <div className="alert alert-danger alert-dismissible fade show" role="alert">
          <strong>Error:</strong> {error}
          <button type="button" className="btn-close" onClick={refetch} />
        </div>

        <button className="btn btn-primary" onClick={refetch}>
          Retry
        </button>
      </div>
    );
  }

  // Check if latest sensor data is recent
  // ESP32 sends every 5 seconds, so 15 seconds is a good timeout
  const isRecentData = data?.timestamp
    ? Date.now() - new Date(data.timestamp).getTime() < 15000
    : false;

  const sensorConnected = Boolean(data && !error && isRecentData);

  const temperature = Number(data?.temperature || 0);
  const heartRate = Number(data?.heartRate || 0);
  const spO2 = Number(data?.spO2 || 0);
  const steps = Number(data?.steps || 0);

  const temperatureChartData = safeHistory.map((item) => ({
    timestamp: item.timestamp,
    temperature: Number(item.temperature || 0),
  }));

  const heartRateChartData = safeHistory.map((item) => ({
    timestamp: item.timestamp,
    heartRate: Number(item.heartRate || 0),
  }));

  const spO2ChartData = safeHistory.map((item) => ({
    timestamp: item.timestamp,
    spO2: Number(item.spO2 || 0),
  }));

  return (
    <div className="sensor-dashboard-page container-fluid py-4 px-3 px-lg-4">
      <div className="mb-5">
        <h1 className="sensor-dashboard__title mb-4">
          ESP32 Sensor Dashboard
        </h1>

        <SensorStatus connected={sensorConnected} lastUpdate={lastUpdate} />
        {data && !sensorConnected && (
          <div className="alert alert-warning mt-3" role="alert">
            ESP32 is disconnected. Showing the last saved reading from the database.
          </div>
        )}
      </div>

      <div className="row g-3 align-items-stretch mb-4">
        <div className="col-12 col-sm-6 col-lg-3 d-flex">
          <SensorCard
            icon={FiThermometer}
            label="Temperature"
            value={temperature.toFixed(1)}
            unit="°C"
            status={getSensorStatus(temperature, 15, 40)}
          />
        </div>

        <div className="col-12 col-sm-6 col-lg-3 d-flex">
          <SensorCard
            icon={FiActivity}
            label="Heart Rate"
            value={Math.round(heartRate)}
            unit="BPM"
            status={getSensorStatus(heartRate, 40, 120)}
          />
        </div>

        <div className="col-12 col-sm-6 col-lg-3 d-flex">
          <SensorCard
            icon={FiDroplet}
            label="Blood Oxygen"
            value={spO2.toFixed(1)}
            unit="%"
            status={getSensorStatus(spO2, 95, 100)}
          />
        </div>

        <div className="col-12 col-sm-6 col-lg-3 d-flex">
          <SensorCard
            icon={FiNavigation}
            label="Steps"
            value={Math.round(steps)}
            unit="steps"
            status="normal"
          />
        </div>
      </div>

      <div className="row g-3 align-items-stretch">
        <div className="col-12 col-lg-6 d-flex">
          <SensorChart
            title="Temperature Trend"
            data={temperatureChartData}
            dataKey="temperature"
            color="#ff6b6b"
          />
        </div>

        <div className="col-12 col-lg-6 d-flex">
          <SensorChart
            title="Heart Rate Trend"
            data={heartRateChartData}
            dataKey="heartRate"
            color="#4ecdc4"
          />
        </div>

        <div className="col-12 col-lg-6 d-flex">
          <SensorChart
            title="Blood Oxygen Trend"
            data={spO2ChartData}
            dataKey="spO2"
            color="#95e1d3"
          />
        </div>

        <div className="col-12 col-lg-6 d-flex">
          <div className="card h-100 w-100 p-3 p-lg-4 shadow-sm border-0">
            <h5 className="mb-3">Sensor Information</h5>
            <div className="sensor-dashboard__info-item d-flex justify-content-between py-2 border-bottom">
              <span className="text-muted">Device ID:</span>
              <strong>{data?.deviceId || "No device"}</strong>
            </div>

            <div className="sensor-dashboard__info">
              <div className="sensor-dashboard__info-item d-flex justify-content-between py-2 border-bottom">
                <span className="text-muted">Data Points Collected:</span>
                <strong>{safeHistory.length}</strong>
              </div>

              <div className="sensor-dashboard__info-item d-flex justify-content-between py-2 border-bottom">
                <span className="text-muted">Polling Interval:</span>
                <strong>5 seconds</strong>
              </div>

              <div className="sensor-dashboard__info-item d-flex justify-content-between py-2 border-bottom">
                <span className="text-muted">Last Update:</span>
                <strong>
                  {lastUpdate ? lastUpdate.toLocaleTimeString() : "No data"}
                </strong>
              </div>

              <div className="sensor-dashboard__info-item d-flex justify-content-between py-2">
                <span className="text-muted">Connection Status:</span>
                <strong className={sensorConnected ? "text-success" : "text-danger"}>
                  {sensorConnected ? "Connected" : "Disconnected"}
                </strong>
              </div>
            </div>

            <button className="btn btn-sm btn-primary mt-3" onClick={refetch}>
              Refresh Now
            </button>
          </div>
        </div>
      </div>

      {loading && (
        <div className="sensor-dashboard__loading-indicator">
          <div className="spinner-border spinner-border-sm text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <small className="ms-2 text-muted">Updating sensor data...</small>
        </div>
      )}
    </div>
  );
}

export default SensorDashboard;