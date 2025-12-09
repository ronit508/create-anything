export function Animations() {
  return (
    <style jsx global>{`
      @keyframes heartbeat-line {
        0%, 100% {
          stroke-dashoffset: 0;
        }
        50% {
          stroke-dashoffset: 200;
        }
      }

      @keyframes heart-pulse {
        0%, 100% {
          transform: scale(1);
        }
        50% {
          transform: scale(1.1);
        }
      }

      .heartbeat-line {
        stroke-dasharray: 400;
        animation: heartbeat-line 2s ease-in-out infinite;
      }

      .heart-pulse {
        animation: heart-pulse 1s ease-in-out infinite;
      }

      input[type="range"]::-webkit-slider-thumb {
        appearance: none;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: white;
        cursor: pointer;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        transition: all 0.2s;
      }

      input[type="range"]::-webkit-slider-thumb:hover {
        transform: scale(1.2);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
      }

      input[type="range"]::-moz-range-thumb {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: white;
        cursor: pointer;
        border: none;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        transition: all 0.2s;
      }

      input[type="range"]::-moz-range-thumb:hover {
        transform: scale(1.2);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
      }
    `}</style>
  );
}
