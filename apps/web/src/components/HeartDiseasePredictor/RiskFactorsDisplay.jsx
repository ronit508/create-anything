export function RiskFactorsDisplay({ triggeredFactors, darkMode }) {
  return (
    <div
      className={`p-4 rounded-xl ${darkMode ? "bg-gray-700" : "bg-gray-50"}`}
    >
      <h3
        className={`font-semibold mb-3 ${darkMode ? "text-white" : "text-gray-800"}`}
      >
        Risk Factors Detected:
      </h3>
      {triggeredFactors.length === 0 ? (
        <p
          className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}
        >
          ✓ No risk factors detected - Keep up the healthy lifestyle!
        </p>
      ) : (
        <div className="space-y-2 text-sm">
          {triggeredFactors.map((factor, index) => (
            <div
              key={index}
              className="flex items-center gap-2 text-red-500 font-semibold"
            >
              ✓ {factor}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
