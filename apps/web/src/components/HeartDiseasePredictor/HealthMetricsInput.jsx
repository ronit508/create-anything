import { Activity, TrendingUp, Droplet, Heart, Brain } from "lucide-react";
import { MetricSlider } from "./MetricSlider";
import {
  getAgeLabel,
  getCholesterolLabel,
  getRestingHRLabel,
  getBPLabel,
  getStressLabel,
  getSliderColor,
} from "@/utils/healthMetricLabels";
import { tooltips } from "@/utils/tooltips";

export function HealthMetricsInput({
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
  onCalculate,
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
        <Activity className="text-blue-500" size={28} />
        Health Metrics Input
      </h2>

      <MetricSlider
        icon={TrendingUp}
        label="Age"
        value={age}
        min={15}
        max={90}
        onChange={setAge}
        unit="years"
        getColor={() => getSliderColor(age, "age")}
        getLabel={getAgeLabel}
        tooltip={tooltips.age}
        darkMode={darkMode}
      />

      <MetricSlider
        icon={Droplet}
        label="Total Cholesterol"
        value={cholesterol}
        min={100}
        max={400}
        onChange={setCholesterol}
        unit="mg/dL"
        getColor={() => getSliderColor(cholesterol, "cholesterol")}
        getLabel={getCholesterolLabel}
        tooltip={tooltips.cholesterol}
        darkMode={darkMode}
      />

      <MetricSlider
        icon={Heart}
        label="Resting Heart Rate"
        value={restingHeartRate}
        min={40}
        max={120}
        onChange={setRestingHeartRate}
        unit="bpm"
        getColor={() => getSliderColor(restingHeartRate, "rhr")}
        getLabel={getRestingHRLabel}
        tooltip={tooltips.rhr}
        darkMode={darkMode}
      />

      <MetricSlider
        icon={Activity}
        label="Systolic Blood Pressure"
        value={restingBP}
        min={80}
        max={180}
        onChange={setRestingBP}
        unit="mmHg"
        getColor={() => getSliderColor(restingBP, "bp")}
        getLabel={getBPLabel}
        tooltip={tooltips.bp}
        darkMode={darkMode}
      />

      <MetricSlider
        icon={Brain}
        label="Lifestyle Stress Score"
        value={stressScore}
        min={1}
        max={10}
        onChange={setStressScore}
        unit="/10"
        getColor={() => getSliderColor(stressScore, "stress")}
        getLabel={getStressLabel}
        tooltip={tooltips.stress}
        darkMode={darkMode}
      />

      <button
        onClick={onCalculate}
        className="w-full py-4 bg-gradient-to-r from-blue-500 to-teal-500 text-white font-bold rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
      >
        <Activity size={24} />
        Calculate Risk Assessment
      </button>
    </div>
  );
}
