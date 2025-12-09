import { useState } from "react";

export function useHeartRiskCalculator() {
  const [riskScore, setRiskScore] = useState(null);
  const [riskLevel, setRiskLevel] = useState(null);
  const [percentageRisk, setPercentageRisk] = useState(null);
  const [showResults, setShowResults] = useState(false);
  const [gaugeProgress, setGaugeProgress] = useState(0);

  const calculateRisk = (
    age,
    cholesterol,
    restingHeartRate,
    restingBP,
    stressScore,
  ) => {
    let score = 0;

    if (age >= 50) score += 1;
    if (cholesterol >= 240) score += 1;
    if (restingHeartRate >= 90) score += 1;
    if (restingBP >= 130) score += 1;
    if (stressScore >= 7) score += 1;

    let level = "";
    if (score <= 1) level = "Low Risk";
    else if (score <= 3) level = "Moderate Risk";
    else level = "High Risk";

    const percentage = (score / 5) * 100;

    setRiskScore(score);
    setRiskLevel(level);
    setPercentageRisk(percentage);
    setShowResults(true);

    setGaugeProgress(0);
    setTimeout(() => setGaugeProgress(percentage), 100);

    return {
      riskScore: score,
      riskLevel: level,
      percentageRisk: percentage,
    };
  };

  const getRiskColor = () => {
    if (!riskLevel) return "#10b981";
    if (riskLevel === "Low Risk") return "#10b981";
    if (riskLevel === "Moderate Risk") return "#f59e0b";
    return "#ef4444";
  };

  return {
    riskScore,
    riskLevel,
    percentageRisk,
    showResults,
    gaugeProgress,
    calculateRisk,
    getRiskColor,
  };
}
