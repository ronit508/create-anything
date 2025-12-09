import { Heart } from "lucide-react";

export function Footer({ darkMode }) {
  return (
    <footer
      className={`py-8 text-center border-t ${darkMode ? "bg-gray-800 border-gray-700 text-gray-400" : "bg-white border-gray-200 text-gray-600"}`}
    >
      <div className="flex items-center justify-center gap-2 mb-3">
        <Heart className="text-red-500 heart-pulse" size={20} />
        <span className="font-bold text-lg bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
          Heartwise PULSE AI
        </span>
      </div>
      <p className="text-sm">
        CBSE Class 12 Artificial Intelligence Capstone Project — Heart Disease
        Risk Estimator
      </p>
      <p
        className={`text-xs mt-2 ${darkMode ? "text-gray-500" : "text-gray-500"}`}
      >
        For educational purposes only. Not a substitute for professional medical
        advice.
      </p>
    </footer>
  );
}
