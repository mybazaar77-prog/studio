
"use client";

import { cn } from "@/lib/utils";

type SpinningWheelProps = {
    rotation: number;
}

export const segments = [
    { color: "#16A34A", text: "99" },
    { color: "#3B82F6", text: "5" },
    { color: "#FBBF24", text: "1" },
    { color: "#3B82F6", text: "10" },
    { color: "#FBBF24", text: "35" },
    { color: "#3B82F6", text: "20" },
    { color: "#FBBF24", text: "49" },
  ];

const numSegments = segments.length;
const anglePerSegment = 360 / numSegments;

export function SpinningWheel({ rotation }: SpinningWheelProps) {
  return (
    <div className="relative w-64 h-64">
      {/* Pointer */}
      <svg
        className="absolute -top-8 left-1/2 -translate-x-1/2 z-10"
        width="32"
        height="40"
        viewBox="0 0 40 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M20 0L40 24L30 24L20 12L10 24L0 24L20 0Z" fill="#15803D" />
        <path d="M20 48L40 24L30 24L20 36L10 24L0 24L20 48Z" fill="#15803D" />
      </svg>
      <div
        className="relative w-64 h-64 rounded-full"
        style={{
          border: '12px solid #16A34A',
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
            <circle cx="100" cy="100" r="15" fill="#0D9488" />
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
       <div className="absolute bottom-[-38px] left-1/2 -translate-x-1/2 w-24 h-12 bg-green-700" style={{ clipPath: 'polygon(20% 0, 80% 0, 100% 100%, 0% 100%)' }}/>
    </div>
  );
}
