"use client";

import { useHealthMetrics } from "@/hooks/useHealthMetrics";
import { useHeartRiskCalculator } from "@/hooks/useHeartRiskCalculator";
import { useRiskHistory } from "@/hooks/useRiskHistory";
import { useDarkMode } from "@/hooks/useDarkMode";
import { getTriggeredFactors, getHealthTips } from "@/utils/healthTips";
import { prepareChartData } from "@/utils/chartData";
import { Header } from "@/components/HeartDiseasePredictor/Header";
import { DarkModeToggle } from "@/components/HeartDiseasePredictor/DarkModeToggle";
import { HealthMetricsInput } from "@/components/HeartDiseasePredictor/HealthMetricsInput";
import { RiskAssessment } from "@/components/HeartDiseasePredictor/RiskAssessment";
import { MetricsChart } from "@/components/HeartDiseasePredictor/MetricsChart";
import { HealthTips } from "@/components/HeartDiseasePredictor/HealthTips";
import { HistoryPanel } from "@/components/HeartDiseasePredictor/HistoryPanel";
import { Footer } from "@/components/HeartDiseasePredictor/Footer";
import { Animations } from "@/components/HeartDiseasePredictor/Animations";

export default function HeartDiseasePredictor() {
  const {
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
  } = useHealthMetrics();

  const {
    riskScore,
    riskLevel,
    percentageRisk,
    showResults,
    gaugeProgress,
    calculateRisk,
    getRiskColor,
  } = useHeartRiskCalculator();

  const { history, showHistory, setShowHistory, addToHistory } =
    useRiskHistory();
  const { darkMode, toggleDarkMode } = useDarkMode();

  const handleCalculate = () => {
    const result = calculateRisk(
      age,
      cholesterol,
      restingHeartRate,
      restingBP,
      stressScore,
    );

    const newEntry = {
      date: new Date().toLocaleString(),
      age,
      cholesterol,
      restingHeartRate,
      restingBP,
      stressScore,
      riskScore: result.riskScore,
      riskLevel: result.riskLevel,
      percentageRisk: result.percentageRisk,
    };

    addToHistory(newEntry);
  };

  const triggeredFactors = getTriggeredFactors(
    age,
    cholesterol,
    restingHeartRate,
    restingBP,
    stressScore,
  );
  const healthTips = getHealthTips(riskLevel);
  const chartData = prepareChartData(
    age,
    cholesterol,
    restingHeartRate,
    restingBP,
    stressScore,
  );

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${darkMode ? "bg-gray-900" : "bg-gradient-to-br from-blue-50 via-white to-teal-50"}`}
    >
      <DarkModeToggle darkMode={darkMode} onToggle={toggleDarkMode} />
      <Header darkMode={darkMode} />

      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div
          className={`grid md:grid-cols-2 gap-8 ${showResults ? "mb-8" : ""}`}
        >
          <HealthMetricsInput
            age={age}
            setAge={setAge}
            cholesterol={cholesterol}
            setCholesterol={setCholesterol}
            restingHeartRate={restingHeartRate}
            setRestingHeartRate={setRestingHeartRate}
            restingBP={restingBP}
            setRestingBP={setRestingBP}
            stressScore={stressScore}
            setStressScore={setStressScore}
            onCalculate={handleCalculate}
            darkMode={darkMode}
          />

          <RiskAssessment
            showResults={showResults}
            riskScore={riskScore}
            riskLevel={riskLevel}
            percentageRisk={percentageRisk}
            gaugeProgress={gaugeProgress}
            riskColor={getRiskColor()}
            triggeredFactors={triggeredFactors}
            darkMode={darkMode}
          />
        </div>

        {showResults && (
          <>
            <MetricsChart chartData={chartData} darkMode={darkMode} />
            <HealthTips tips={healthTips} darkMode={darkMode} />
          </>
        )}

        <HistoryPanel
          history={history}
          showHistory={showHistory}
          onToggle={() => setShowHistory(!showHistory)}
          darkMode={darkMode}
        />
      </div>

      <Footer darkMode={darkMode} />
      <Animations />
    </div>
  );
}
