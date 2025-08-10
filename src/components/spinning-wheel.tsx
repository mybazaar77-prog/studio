
"use client";

import { cn } from "@/lib/utils";

type SpinningWheelProps = {
    rotation: number;
}

export const segments = [
    { color: "#FBBF24", text: "1" },
    { color: "#3B82F6", text: "10" },
    { color: "#FBBF24", text: "35" },
    { color: "#3B82F6", text: "20" },
    { color: "#FBBF24", text: "49" },
    { color: "#16A34A", text: "99" },
    { color: "#3B82F6", text: "5" },
  ];

const numSegments = segments.length;
const anglePerSegment = 360 / numSegments;

export function SpinningWheel({ rotation }: SpinningWheelProps) {
  return (
    <div className="relative w-56 h-56">
      {/* Pointer */}
      <div className="absolute top-1/2 -right-4 -translate-y-1/2 z-10" style={{
        width: 0,
        height: 0,
        borderTop: '15px solid transparent',
        borderBottom: '15px solid transparent',
        borderLeft: '20px solid #dc2626' /* Red arrow */
      }}></div>
      <div
        className="relative w-full h-full rounded-full"
        style={{
          border: '10px solid #e5e7eb',
        }}
      >
        <div
          className="w-full h-full transition-transform duration-[4000ms] ease-out"
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          <svg viewBox="0 0 200 200" className="w-full h-full">
            {segments.map((segment, index) => {
              const startAngle = index * anglePerSegment;
              const endAngle = startAngle + anglePerSegment;
              const startX = 100 + 100 * Math.cos((startAngle * Math.PI) / 180);
              const startY = 100 + 100 * Math.sin((startAngle * Math.PI) / 180);
              const endX = 100 + 100 * Math.cos((endAngle * Math.PI) / 180);
              const endY = 100 + 100 * Math.sin((endAngle * Math.PI) / 180);

              const largeArcFlag = anglePerSegment > 180 ? 1 : 0;

              const pathData = [
                `M 100,100`, // Move to center
                `L ${startX},${startY}`, // Line to start of arc
                `A 100,100 0 ${largeArcFlag} 1 ${endX},${endY}`, // Arc to end
                `L 100,100`, // Line back to center
              ].join(" ");

              return <path key={index} d={pathData} fill={segment.color} />;
            })}
             {/* Center circle */}
            <circle cx="100" cy="100" r="15" fill="#fff" />
             {/* Numbers */}
             {segments.map((segment, index) => {
              if (!segment.text) return null;
              
              const angle = (index * anglePerSegment + anglePerSegment / 2) * Math.PI / 180;
              const radius = 75;
              const x = 100 + radius * Math.cos(angle);
              const y = 100 + radius * Math.sin(angle);

              return (
                <text
                  key={index}
                  x={x}
                  y={y}
                  dy="0.35em"
                  textAnchor="middle"
                  fill="white"
                  fontSize="14"
                  fontWeight="bold"
                  transform={`rotate(${angle * 180 / Math.PI + 90}, ${x}, ${y})`}
                >
                  {segment.text}
                </text>
              );
            })}
          </svg>
        </div>
      </div>
       {/* Stand */}
       <div className="absolute bottom-[-28px] left-1/2 -translate-x-1/2 w-24 h-12 bg-gray-700" style={{ clipPath: 'polygon(20% 0, 80% 0, 100% 100%, 0% 100%)' }}/>
    </div>
  );
}
