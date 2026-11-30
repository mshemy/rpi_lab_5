import './GeometricArt.css';

export default function GeometricArt() {
  return (
    <div className="geometric-art" aria-hidden="true">
      <svg
        className="geometric-art__svg"
        viewBox="0 0 520 430"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="circleShadow" x="-15%" y="-15%" width="130%" height="135%">
            <feDropShadow
              dx="0"
              dy="4"
              stdDeviation="4.5"
              floodColor="#193234"
              floodOpacity="0.2"
            />
          </filter>
        </defs>

        {/* Верхний левый бирюзовый круг */}
        <circle
          cx="188"
          cy="158"
          r="104"
          fill="#147a7f"
          filter="url(#circleShadow)"
        />

        {/* Правый персиковый круг */}
        <circle
          cx="362"
          cy="202"
          r="98"
          fill="#f49d60"
          filter="url(#circleShadow)"
        />

        {/* Нижний тёмный круг (поверх остальных) */}
        <circle
          cx="248"
          cy="286"
          r="66"
          fill="#193234"
          filter="url(#circleShadow)"
        />
      </svg>
    </div>
  );
}
