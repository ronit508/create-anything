import { Heart } from "lucide-react";

export function Header({ darkMode }) {
  return (
    <header
      className={`pt-12 pb-8 text-center ${darkMode ? "text-white" : "text-gray-800"}`}
    >
      <div className="flex items-center justify-center mb-4 gap-3">
        <Heart className="text-red-500 heart-pulse" size={48} />
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
          Heartwise
          <br className="md:hidden" />
          <span className="hidden md:inline"> </span>PULSE AI
        </h1>
      </div>

      <div className="flex justify-center mt-6">
        <svg width="200" height="50" viewBox="0 0 200 50">
          <polyline
            points="0,25 40,25 45,10 50,40 55,25 200,25"
            fill="none"
            stroke={darkMode ? "#60a5fa" : "#3b82f6"}
            strokeWidth="3"
            className="heartbeat-line"
          />
        </svg>
      </div>

      <p
        className={`mt-4 text-lg ${darkMode ? "text-gray-300" : "text-gray-600"}`}
      >
        Advanced AI-Powered Health Assessment Tool
      </p>
    </header>
  );
}
