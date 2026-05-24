import { useState, useEffect } from "react";

// API service functions
const API_URL = "http://localhost:5000/api";

const getLatestReading = async () => {
  const response = await fetch(`${API_URL}/sensor/latest`);
  if (!response.ok) throw new Error("Failed to fetch latest sensor reading");
  return response.json();
};

const getReadingHistoryByMinutes = async (minutes = 60) => {
  const response = await fetch(`${API_URL}/sensor/history?minutes=${minutes}`);
  if (!response.ok) throw new Error("Failed to fetch sensor history");
  return response.json();
};

export const useSensorData = (pollInterval = 5000) => {
  const [data, setData] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);

  const fetchSensorData = async () => {
    try {
      setError(null);
      const latest = await getLatestReading();
      const historyData = await getReadingHistoryByMinutes(60);

      setData(latest);
      setHistory(historyData.data || []);
      setLastUpdate(new Date());
      setLoading(false);
    } catch (err) {
      console.error("Error fetching sensor data:", err);
      setError(err.message || "Failed to fetch sensor data");
      setLoading(false);
    }
  };

  useEffect(() => {
    // Initial fetch
    fetchSensorData();

    // Set up polling interval
    const interval = setInterval(fetchSensorData, pollInterval);

    // Cleanup
    return () => clearInterval(interval);
  }, [pollInterval]);

  return {
    data,
    history,
    loading,
    error,
    lastUpdate,
    refetch: fetchSensorData,
  };
};
