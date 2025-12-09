import { History, ChevronDown, ChevronUp } from "lucide-react";

export function HistoryPanel({ history, showHistory, onToggle, darkMode }) {
  if (history.length === 0) return null;

  return (
    <div
      className={`rounded-3xl shadow-2xl p-8 transition-all duration-500 ${
        darkMode
          ? "bg-gray-800 shadow-blue-900/50"
          : "bg-white shadow-blue-200/50"
      }`}
    >
      <button
        onClick={onToggle}
        className={`w-full flex items-center justify-between text-2xl font-bold ${darkMode ? "text-white" : "text-gray-800"}`}
      >
        <div className="flex items-center gap-3">
          <History className="text-blue-500" size={28} />
          Previous Results ({history.length})
        </div>
        {showHistory ? <ChevronUp size={28} /> : <ChevronDown size={28} />}
      </button>

      {showHistory && (
        <div className="mt-6 space-y-4">
          {history.map((entry, index) => (
            <div
              key={index}
              className={`p-4 rounded-xl ${darkMode ? "bg-gray-700" : "bg-gray-50"}`}
            >
              <div className="flex justify-between items-center mb-2">
                <span
                  className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                >
                  {entry.date}
                </span>
                <div className="flex items-center gap-3">
                  <span
                    className={`text-lg font-bold ${darkMode ? "text-white" : "text-gray-800"}`}
                  >
                    {entry.percentageRisk}%
                  </span>
                  <span
                    className="px-3 py-1 rounded-full text-white text-sm font-bold"
                    style={{
                      backgroundColor:
                        entry.riskLevel === "Low Risk"
                          ? "#10b981"
                          : entry.riskLevel === "Moderate Risk"
                            ? "#f59e0b"
                            : "#ef4444",
                    }}
                  >
                    {entry.riskLevel}
                  </span>
                </div>
              </div>
              <div
                className={`text-sm grid grid-cols-2 md:grid-cols-5 gap-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}
              >
                <div>Age: {entry.age}</div>
                <div>Chol: {entry.cholesterol}</div>
                <div>RHR: {entry.restingHeartRate}</div>
                <div>BP: {entry.restingBP}</div>
                <div>Stress: {entry.stressScore}/10</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
