import { useState, useEffect } from "react";

export function useRiskHistory() {
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    const savedHistory = localStorage.getItem("heartRiskHistory");
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  const addToHistory = (entry) => {
    const updatedHistory = [entry, ...history].slice(0, 3);
    setHistory(updatedHistory);
    localStorage.setItem("heartRiskHistory", JSON.stringify(updatedHistory));
  };

  return {
    history,
    showHistory,
    setShowHistory,
    addToHistory,
  };
}
