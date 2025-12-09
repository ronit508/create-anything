import { Heart, Activity } from "lucide-react";
import { RiskGauge } from "./RiskGauge";
import { RiskFactorsDisplay } from "./RiskFactorsDisplay";

export function RiskAssessment({
  showResults,
  riskScore,
  riskLevel,
  percentageRisk,
  gaugeProgress,
  riskColor,
  triggeredFactors,
  darkMode,
}) {
  return (
    <div
      className={`rounded-3xl shadow-2xl p-8 transition-all duration-500 ${
        darkMode
          ? "bg-gray-800 shadow-blue-900/50"
          : "bg-white shadow-blue-200/50"
      }`}
    >
      <h2
        className={`text-2xl font-bold mb-6 flex items-center gap-3 ${darkMode ? "text-white" : "text-gray-800"}`}
      >
        <Heart className="text-red-500" size={28} />
        Risk Assessment
      </h2>

      {!showResults ? (
        <div className="flex flex-col items-center justify-center h-96 text-center">
          <Activity
            size={80}
            className={`mb-4 ${darkMode ? "text-gray-600" : "text-gray-300"}`}
          />
          <p
            className={`text-xl ${darkMode ? "text-gray-400" : "text-gray-500"}`}
          >
            Enter your health metrics and click
            <br />
            "Calculate Risk Assessment" to see results
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          <RiskGauge
            riskScore={riskScore}
            riskLevel={riskLevel}
            percentageRisk={percentageRisk}
            gaugeProgress={gaugeProgress}
            riskColor={riskColor}
            darkMode={darkMode}
          />
          <RiskFactorsDisplay
            triggeredFactors={triggeredFactors}
            darkMode={darkMode}
          />
        </div>
      )}
    </div>
  );
}
