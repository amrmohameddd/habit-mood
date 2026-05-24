import "./SensorChart.css";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

function SensorChart({ title, data = [], dataKey, color = "#3498db" }) {
  if (!data || data.length === 0) {
    return (
      <div className="card sensor-chart h-100 w-100 p-3 p-lg-4 shadow-sm border-0">
        <h5 className="sensor-chart__title mb-4">{title}</h5>
        <div className="sensor-chart__empty d-flex align-items-center justify-content-center">
          <p className="text-muted mb-0">No data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card sensor-chart h-100 w-100 p-3 p-lg-4 shadow-sm border-0">
      <h5 className="sensor-chart__title mb-4">{title}</h5>
      <div className="sensor-chart__container">
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" vertical={false} />
            <XAxis
              dataKey="timestamp"
              tick={{ fontSize: 12, fill: "var(--text-muted)" }}
              stroke="var(--border-light)"
              tickFormatter={(value) => {
                if (!value) return "";
                const date = new Date(value);
                return `${date.getHours()}:${String(date.getMinutes()).padStart(2, "0")}`;
              }}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "var(--text-muted)" }}
              stroke="var(--border-light)"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--container-bg)",
                border: "1px solid var(--border-light)",
                borderRadius: "0.8rem",
                padding: "0.8rem",
              }}
              labelStyle={{ color: "var(--text-primary)" }}
              formatter={(value) => [value.toFixed(2), dataKey]}
              labelFormatter={(label) => {
                if (!label) return "";
                const date = new Date(label);
                return `${date.getHours()}:${String(date.getMinutes()).padStart(2, "0")}`;
              }}
            />
            <Line
              type="monotone"
              dataKey={dataKey}
              stroke={color}
              strokeWidth={2}
              dot={false}
              isAnimationActive={true}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default SensorChart;
