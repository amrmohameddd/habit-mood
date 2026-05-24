import { FiActivity } from "react-icons/fi";
import "./ActivityChart.css";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

function ActivityChart({ data = [] }) {
  const chartData = (data || []).map((d) => ({
    date: new Date(d.date).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    }),
    steps: d.steps,
  }));

  // Calculate max and overlay values to create light-top / dark-bottom bar effect
  const maxVal = Math.max(...chartData.map((d) => d.steps), 5000);
  const enriched = chartData.map((d) => ({
    ...d,
    overlay: Math.max(0, Math.round(maxVal - d.steps)),
  }));

  return (
    <div className="card w-100 p-4 shadow-sm border-0 activity-chart">
      {/* Header with Icon and Badge */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center gap-2">
          <div className="activity-chart__icon">
            <FiActivity />
          </div>
          <h5 className="mb-0">Daily Activity (Steps)</h5>
        </div>
        <span className="activity-chart__badge">Weekly</span>
      </div>

      {/* Chart */}
      <div className="activity-chart__container">
        <ResponsiveContainer width="100%" height={200} minWidth={0}>
          <BarChart data={enriched}>
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12, fill: "var(--text-muted)" }}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(0, 0, 0, 0.8)",
                border: "none",
                borderRadius: "0.4rem",
                color: "#fff",
              }}
            />
            {/* bottom: steps (dark), top: overlay (light) */}
            <Bar
              dataKey="steps"
              stackId="a"
              fill="var(--secondary-dark)"
              radius={[8, 8, 0, 0]}
            />
            <Bar
              dataKey="overlay"
              stackId="a"
              fill="var(--secondary-light)"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ActivityChart;
