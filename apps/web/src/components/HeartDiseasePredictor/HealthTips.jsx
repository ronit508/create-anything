import { Brain } from "lucide-react";

export function HealthTips({ tips, darkMode }) {
  return (
    <div
      className={`rounded-3xl shadow-2xl p-8 mb-8 transition-all duration-500 ${
        darkMode
          ? "bg-gray-800 shadow-blue-900/50"
          : "bg-white shadow-blue-200/50"
      }`}
    >
      <h2
        className={`text-2xl font-bold mb-6 flex items-center gap-3 ${darkMode ? "text-white" : "text-gray-800"}`}
      >
        <Brain className="text-teal-500" size={28} />
        Personalized Health Recommendations
      </h2>
      <div className="grid md:grid-cols-2 gap-4">
        {tips.map((tip, index) => (
          <div
            key={index}
            className={`p-4 rounded-xl transition-all duration-300 hover:scale-105 ${
              darkMode
                ? "bg-gray-700"
                : "bg-gradient-to-r from-blue-50 to-teal-50"
            }`}
          >
            <p className={`${darkMode ? "text-gray-200" : "text-gray-700"}`}>
              {tip}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
