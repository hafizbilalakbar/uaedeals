import React from "react";

const UAEMap = ({ activeEmirate }) => {
  const emirates = [
    { id: "abudhabi", name: "Abu Dhabi", x: 0.15, y: 0.25, w: 0.18, h: 0.2 },
    { id: "dubai", name: "Dubai", x: 0.55, y: 0.25, w: 0.15, h: 0.2 },
    { id: "sharjah", name: "Sharjah", x: 0.7, y: 0.3, w: 0.1, h: 0.18 },
    { id: "ajman", name: "Ajman", x: 0.78, y: 0.42, w: 0.05, h: 0.1 },
    { id: "ras-al-khaimah", name: "Ras Al Khaimah", x: 0.65, y: 0.55, w: 0.1, h: 0.12 },
    { id: "fujairah", name: "Fujairah", x: 0.85, y: 0.35, w: 0.08, h: 0.14 },
    { id: "umm-al-quwain", name: "Umm Al Quwain", x: 0.72, y: 0.6, w: 0.04, h: 0.08 },
  ];

  return (
    <svg
      className="w-full h-[300px] relative"
      viewBox="0 0 1 1"
      aria-label="UAE Emirates map"
    >
      <rect
        width="1"
        height="1"
        fill="#e2e8f0"
        rx="0.02"
        ry="0.02"
      />
      <g fill="#1e293b">
        {emirates.map((e) => (
          <g key={e.id}>
            <rect
              x={e.x}
              y={e.y}
              width={e.w}
              height={e.h}
              rx="0.01"
              ry="0.01"
              className={cn(
                "hover:opacity-90 transition-opacity",
                activeEmirate === e.id
                  ? "fill-brand-green-600 stroke-white stroke-0.5"
                  : "fill-white"
            )}
            onClick={() => {}}
          />
          <text
            x={e.x + e.w / 2}
            y={e.y + e.h / 2 + 0.01}
            fontSize={e.h > 0.12 ? "0.4%" : "0.3%"}
            textAnchor="middle"
            fill="#64748b"
            className="pointer-events-none select-none"
          >
            {e.name}
          </text>
        </g>
      ))}
      </g>
    </svg>
  );
};

export default UAEMap;