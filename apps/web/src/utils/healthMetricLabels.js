export const getAgeLabel = (age) => {
  if (age < 50) return { text: "Normal", color: "#10b981" };
  return { text: "Higher Risk", color: "#ef4444" };
};

export const getCholesterolLabel = (cholesterol) => {
  if (cholesterol < 200) return { text: "Normal", color: "#10b981" };
  if (cholesterol < 240) return { text: "Elevated", color: "#f59e0b" };
  return { text: "High", color: "#ef4444" };
};

export const getRestingHRLabel = (restingHeartRate) => {
  if (restingHeartRate >= 60 && restingHeartRate < 90)
    return { text: "Normal", color: "#10b981" };
  return { text: "High", color: "#ef4444" };
};

export const getBPLabel = (restingBP) => {
  if (restingBP < 120) return { text: "Normal", color: "#10b981" };
  if (restingBP < 130) return { text: "Elevated", color: "#f59e0b" };
  return { text: "High", color: "#ef4444" };
};

export const getStressLabel = (stressScore) => {
  if (stressScore < 7) return { text: "Normal", color: "#10b981" };
  return { text: "High", color: "#ef4444" };
};

export const getSliderColor = (value, type) => {
  if (type === "age") {
    return value >= 50 ? "#ef4444" : "#10b981";
  } else if (type === "cholesterol") {
    if (value < 200) return "#10b981";
    if (value < 240) return "#f59e0b";
    return "#ef4444";
  } else if (type === "rhr") {
    return value >= 90 ? "#ef4444" : "#10b981";
  } else if (type === "bp") {
    if (value < 120) return "#10b981";
    if (value < 130) return "#f59e0b";
    return "#ef4444";
  } else if (type === "stress") {
    return value >= 7 ? "#ef4444" : "#10b981";
  }
};
