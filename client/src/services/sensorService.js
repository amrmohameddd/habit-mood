import { fetchClient } from "./fetchClient.js";

export const getLatestReading = async () => {
  try {
    const data = await fetchClient("/sensor/latest");
    return data;
  } catch (error) {
    console.error("Error fetching latest sensor reading:", error);
    throw error;
  }
};

export const getReadingHistory = async (period = "24h") => {
  try {
    const data = await fetchClient(`/sensor/history?period=${period}`);
    return data;
  } catch (error) {
    console.error("Error fetching sensor history:", error);
    throw error;
  }
};

export const getReadingHistoryByMinutes = async (minutes = 60) => {
  try {
    const data = await fetchClient(`/sensor/history?minutes=${minutes}`);
    return data;
  } catch (error) {
    console.error("Error fetching sensor history by minutes:", error);
    throw error;
  }
};
