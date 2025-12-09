export function RiskGauge({
  riskScore,
  riskLevel,
  percentageRisk,
  gaugeProgress,
  riskColor,
  darkMode,
}) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-48 h-48">
        <svg className="transform -rotate-90 w-48 h-48">
          <circle
            cx="96"
            cy="96"
            r="80"
            stroke={darkMode ? "#374151" : "#e5e7eb"}
            strokeWidth="16"
            fill="none"
          />
          <circle
            cx="96"
            cy="96"
            r="80"
            stroke={riskColor}
            strokeWidth="16"
            fill="none"
            strokeDasharray={`${2 * Math.PI * 80}`}
            strokeDashoffset={`${2 * Math.PI * 80 * (1 - gaugeProgress / 100)}`}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
            style={{ filter: "drop-shadow(0 0 8px currentColor)" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div
            className={`text-5xl font-bold ${darkMode ? "text-white" : "text-gray-800"}`}
          >
            {riskScore}/5
          </div>
          <div className="text-sm text-gray-500 mt-1">Risk Score</div>
        </div>
      </div>

      <div
        className="mt-6 px-6 py-3 rounded-full font-bold text-white text-xl shadow-lg"
        style={{ backgroundColor: riskColor }}
      >
        {riskLevel}
      </div>

      <div
        className={`mt-3 text-2xl font-bold ${darkMode ? "text-white" : "text-gray-800"}`}
      >
        Estimated Risk: {percentageRisk}%
      </div>
    </div>
  );
}
