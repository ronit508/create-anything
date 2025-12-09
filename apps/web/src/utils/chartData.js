export const prepareChartData = (
  age,
  cholesterol,
  restingHeartRate,
  restingBP,
  stressScore,
) => {
  return [
    {
      name: "Age",
      yours: age,
      healthy: 35,
      max: 90,
    },
    {
      name: "Cholesterol",
      yours: cholesterol,
      healthy: 200,
      max: 300,
    },
    {
      name: "Resting HR",
      yours: restingHeartRate,
      healthy: 70,
      max: 120,
    },
    {
      name: "BP",
      yours: restingBP,
      healthy: 120,
      max: 180,
    },
    {
      name: "Stress",
      yours: stressScore,
      healthy: 3,
      max: 10,
    },
  ];
};
