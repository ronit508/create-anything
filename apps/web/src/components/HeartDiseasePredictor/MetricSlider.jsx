import { useState } from "react";
import { Info } from "lucide-react";

export function MetricSlider({
  icon: Icon,
  label,
  value,
  min,
  max,
  onChange,
  unit,
  getColor,
  getLabel,
  tooltip,
  darkMode,
}) {
  const [hoveredTooltip, setHoveredTooltip] = useState(false);
  const labelData = getLabel(value);

  return (
    <div className="mb-6">
      <label
        className={`flex items-center gap-2 mb-2 font-semibold ${darkMode ? "text-gray-200" : "text-gray-700"}`}
      >
        <Icon size={18} className={getColor(value)} />
        {label}: {value} {unit}
        {tooltip && (
          <div className="relative inline-block ml-1">
            <Info
              size={16}
              className="text-gray-400 cursor-help"
              onMouseEnter={() => setHoveredTooltip(true)}
              onMouseLeave={() => setHoveredTooltip(false)}
            />
            {hoveredTooltip && (
              <div
                className={`absolute left-0 top-6 w-64 p-3 rounded-lg shadow-lg z-50 text-sm ${darkMode ? "bg-gray-700 text-gray-200" : "bg-white text-gray-700"}`}
              >
                {tooltip}
              </div>
            )}
          </div>
        )}
      </label>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-3 rounded-lg appearance-none cursor-pointer"
        style={{
          background: `linear-gradient(to right, ${getColor(value)} 0%, ${getColor(value)} ${((value - min) / (max - min)) * 100}%, ${darkMode ? "#374151" : "#e5e7eb"} ${((value - min) / (max - min)) * 100}%, ${darkMode ? "#374151" : "#e5e7eb"} 100%)`,
        }}
      />
      <div className="flex justify-between text-sm text-gray-500 mt-1">
        <span>{min}</span>
        <span>{max}</span>
      </div>
      <div className="mt-2 text-center">
        <span
          className="text-sm font-semibold px-3 py-1 rounded-full"
          style={{
            backgroundColor: labelData.color + "20",
            color: labelData.color,
          }}
        >
          {labelData.text}
        </span>
      </div>
    </div>
  );
}
