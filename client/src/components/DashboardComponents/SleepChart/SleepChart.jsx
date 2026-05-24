import "./SleepChart.css";
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip } from "recharts";
import { BsMoonStars } from "react-icons/bs";

function SleepChart({ data = [] }) {
  const chartData = (data || []).map((d) => ({
    date: new Date(d.date).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    }),
    sleep: d.sleep,
  }));

  // compute max and overlay values to create the light-top / dark-bottom bar effect
  const maxVal = Math.max(...chartData.map((d) => d.sleep), 8);
  const enriched = chartData.map((d) => ({
    ...d,
    overlay: Math.max(0, Math.round(maxVal - d.sleep)),
  }));

  // compute average for header
  const avg = chartData.length
    ? chartData.reduce((s, d) => s + d.sleep, 0) / chartData.length
    : 0;
  const avgHours = Math.floor(avg || 0);
  const avgMins = Math.round(((avg || 0) - avgHours) * 60);
  const avgText = `${avgHours}h ${avgMins}m avg`;

  return (
    <div className="card h-100 w-100 p-3 shadow-sm sleep-chart border-0">
      <div className="d-flex align-items-center justify-content-between mb-2">
        <div className="d-flex align-items-center gap-2">
          <span className="sleep-chart__icon d-inline-flex align-items-center justify-content-center">
            <BsMoonStars />
          </span>
          <h5 className="mb-0">Sleep Quality</h5>
        </div>
        <div className="text-primary small sleep-chart__avg">{avgText}</div>
      </div>

      <div style={{ width: "100%" }}>
        <ResponsiveContainer width="100%" height={140} minWidth={0}>
          <BarChart data={enriched}>
            <XAxis dataKey="date" tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(0, 0, 0, 0.8)",
                border: "none",
                borderRadius: "0.4rem",
                color: "#fff",
              }}
            />
            {/* bottom: sleep (dark), top: overlay (light) */}
            <Bar
              dataKey="sleep"
              stackId="a"
              fill="var(--primary-dark)"
              radius={[6, 6, 0, 0]}
            />
            <Bar
              dataKey="overlay"
              stackId="a"
              fill="var(--tertiary-light)"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default SleepChart;
