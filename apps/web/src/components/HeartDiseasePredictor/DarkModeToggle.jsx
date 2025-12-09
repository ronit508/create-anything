import { Sun, Moon } from "lucide-react";

export function DarkModeToggle({ darkMode, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className={`fixed top-6 right-6 z-50 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${
        darkMode ? "bg-yellow-400 text-gray-900" : "bg-gray-800 text-white"
      }`}
    >
      {darkMode ? <Sun size={24} /> : <Moon size={24} />}
    </button>
  );
}
