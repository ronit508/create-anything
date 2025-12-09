import { useState } from "react";

export function useHealthMetrics() {
  const [age, setAge] = useState(45);
  const [cholesterol, setCholesterol] = useState(200);
  const [restingHeartRate, setRestingHeartRate] = useState(70);
  const [restingBP, setRestingBP] = useState(120);
  const [stressScore, setStressScore] = useState(5);

  return {
    age,
    setAge,
    cholesterol,
    setCholesterol,
    restingHeartRate,
    setRestingHeartRate,
    restingBP,
    setRestingBP,
    stressScore,
    setStressScore,
  };
}
