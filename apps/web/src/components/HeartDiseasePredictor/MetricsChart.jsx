import { TrendingUp } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export function MetricsChart({ chartData, darkMode }) {
  return (
    <div
      className={`rounded-3xl shadow-2xl p-8 mb-8 transition-all duration-500 ${
        darkMode
          ? "bg-gray-800 shadow-blue-900/50"
          : "bg-white shadow-blue-200/50"
      }`}
    >
      <h2
        className={`text-2xl font-bold mb-6 flex items-center gap-3 ${darkMode ? "text-white" : "text-gray-800"}`}
      >
        <TrendingUp className="text-blue-500" size={28} />
        Your Metrics vs. Healthy Range
      </h2>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={darkMode ? "#374151" : "#e5e7eb"}
            />
            <XAxis dataKey="name" stroke={darkMode ? "#9ca3af" : "#6b7280"} />
            <YAxis stroke={darkMode ? "#9ca3af" : "#6b7280"} />
            <Tooltip
              contentStyle={{
                backgroundColor: darkMode ? "#1f2937" : "#ffffff",
                border: "none",
                borderRadius: "8px",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
              }}
              labelStyle={{ color: darkMode ? "#ffffff" : "#000000" }}
            />
            <Bar
              dataKey="yours"
              fill="#3b82f6"
              name="Your Value"
              radius={[8, 8, 0, 0]}
            />
            <Bar
              dataKey="healthy"
              fill="#10b981"
              name="Healthy Range"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
