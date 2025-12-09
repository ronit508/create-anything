export const getHealthTips = (riskLevel) => {
  if (riskLevel === "Low Risk") {
    return [
      "✓ Maintain your current healthy lifestyle",
      "✓ Continue regular exercise (150 min/week)",
      "✓ Annual health checkups recommended",
      "✓ Keep stress levels managed",
    ];
  } else if (riskLevel === "Moderate Risk") {
    return [
      "⚠ Consider reducing cholesterol through diet",
      "⚠ Increase cardiovascular exercise gradually",
      "⚠ Schedule a health screening with your doctor",
      "⚠ Practice stress-reduction techniques daily",
      "⚠ Monitor blood pressure regularly",
    ];
  } else {
    return [
      "🚨 Consult a cardiologist immediately",
      "🚨 Lifestyle changes are critical",
      "🚨 Consider medication under doctor guidance",
      "🚨 Reduce sodium and saturated fat intake",
      "🚨 Implement daily stress management",
      "🚨 Get comprehensive cardiac screening",
    ];
  }
};

export const getTriggeredFactors = (
  age,
  cholesterol,
  restingHeartRate,
  restingBP,
  stressScore,
) => {
  const factors = [];
  if (age >= 50) factors.push("Age ≥ 50");
  if (cholesterol >= 240) factors.push("Cholesterol ≥ 240 mg/dL");
  if (restingHeartRate >= 90) factors.push("Resting HR ≥ 90 bpm");
  if (restingBP >= 130) factors.push("BP ≥ 130 mmHg");
  if (stressScore >= 7) factors.push("Stress ≥ 7/10");
  return factors;
};
